import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createOrder,readOrder,beginCharge,enqueueWebhook,database,closeDatabase } from '../lib/payments/store.mjs';
import { applyTransaction,submitClaimed } from '../lib/payments/service.mjs';
import { recoverTransactions } from '../lib/payments/gateway.mjs';
const dir=mkdtempSync(join(tmpdir(),'qelora-payment-test-'));
process.env.PAYMENT_DB_PATH=join(dir,'orders.sqlite');
const order={items:[],total:1000,subtotal:1000,shipping:0,tax:0,currency:'USD',checkout:{email:'qa@example.com'}};
test.after(()=>{closeDatabase();rmSync(dir,{recursive:true,force:true});});
test('repeat session requests use the same durable order and body mismatch fails',()=>{
 const a=createOrder('owner','request1','cart1',order),b=createOrder('owner','request1','cart1',order);
 assert.equal(a.reference,b.reference);assert.throws(()=>createOrder('owner','request1','different',order));
 assert.equal(createOrder('owner','different-key','cart1',order).reference,a.reference);
});
test('different browser cannot claim an order and duplicate submit cannot recharge',async()=>{
 const a=createOrder('owner','request2','cart2',order);
 assert.throws(()=>beginCharge(a.reference,'other'));
 const first=beginCharge(a.reference,'owner');assert.ok(first.claimed);
 assert.equal(beginCharge(a.reference,'owner').claimed,false);
 let calls=0;await submitClaimed(first.row,{},async()=>{calls++;throw new Error('timeout');});
 assert.equal(calls,1);assert.equal(readOrder(a.reference).state,'pending');assert.equal(beginCharge(a.reference,'owner').claimed,false);
});
test('transactions require matching invoice, amount, currency and transaction ID',()=>{
 const a=createOrder('owner','request3','cart3',order);
 const valid={id:'111',reference:a.reference,amount:1000,currency:'USD',type:'authCaptureTransaction',status:'capturedPendingSettlement',responseCode:'1',parentId:null};
 for(const bad of [{...valid,amount:1},{...valid,currency:'EUR'},{...valid,reference:'other'}]) assert.throws(()=>applyTransaction(a.reference,bad));
 applyTransaction(a.reference,valid);assert.equal(readOrder(a.reference).state,'captured_pending_settlement');
 assert.throws(()=>applyTransaction(a.reference,{...valid,id:'222'}));
 applyTransaction(a.reference,{...valid,status:'settledSuccessfully'});assert.equal(readOrder(a.reference).state,'settled');
 applyTransaction(a.reference,valid);assert.equal(readOrder(a.reference).state,'settled');
 const refund={...valid,id:'333',parentId:'111',type:'refundTransaction',amount:200,status:'refundSettledSuccessfully'};
 applyTransaction(a.reference,refund);assert.equal(readOrder(a.reference).state,'partial_refund');
 applyTransaction(a.reference,refund);assert.equal(database().prepare('SELECT count(*) n FROM payment_transactions WHERE id=?').get('333').n,1);
});
test('valid events are durably deduplicated and still exist after reopening DB',()=>{
 const event={id:'n1',eventType:'net.authorize.payment.authcapture.created',transactionId:'111'};
 enqueueWebhook(event);enqueueWebhook(event);closeDatabase();
 assert.equal(database().prepare('SELECT count(*) n FROM webhook_queue WHERE id=?').get('n1').n,1);
});
test('expired sessions are never sent for payment',()=>{
 const a=createOrder('owner','request4','cart4',order);
 database().prepare('UPDATE orders SET expires=0 WHERE reference=?').run(a.reference);
 assert.equal(beginCharge(a.reference,'owner').claimed,false);assert.equal(readOrder(a.reference).state,'expired');
});
test('voiding a refund leaves the original settled sale intact',()=>{
 const a=createOrder('owner','refund-void','refund-void',order);
 const sale={id:'777',reference:a.reference,amount:1000,currency:'USD',type:'authCaptureTransaction',status:'settledSuccessfully',responseCode:'1',parentId:null};
 applyTransaction(a.reference,sale);
 const refund={...sale,id:'778',parentId:'777',type:'refundTransaction',status:'refundPendingSettlement'};
 applyTransaction(a.reference,refund);assert.equal(readOrder(a.reference).state,'refund_pending');
 applyTransaction(a.reference,{...refund,status:'voided'});assert.equal(readOrder(a.reference).state,'settled');
 applyTransaction(a.reference,sale);assert.equal(readOrder(a.reference).state,'settled');
});
test('new checkout key can purchase identical items after a confirmed order',()=>{
 const a=createOrder('repeat-owner','purchase-one','same-items',order);
 applyTransaction(a.reference,{id:'991',reference:a.reference,amount:1000,currency:'USD',type:'authCaptureTransaction',status:'settledSuccessfully',responseCode:'1',parentId:null});
 const b=createOrder('repeat-owner','purchase-two','same-items',order);
 assert.notEqual(a.reference,b.reference);
});
test('unknown payment is found after settlement without submitting another charge',async()=>{
 const calls=[];
 const rpc=async(name,args)=>{calls.push(name);if(name==='getUnsettledTransactionListRequest')return {transactions:[]};if(name==='getSettledBatchListRequest')return {batchList:[{batchId:'b1'}]};if(name==='getTransactionListRequest'){assert.equal(args.batchId,'b1');return {transactions:[{transId:'1001',invoiceNumber:'wanted'}]};}throw new Error('unexpected_charge');};
 const found=await recoverTransactions(['wanted'],Date.now()-86400000,rpc);
 assert.deepEqual(found,[{id:'1001',reference:'wanted'}]);assert.ok(!calls.includes('createTransactionRequest'));
});
test('duplicate-transaction gateway response remains pending until verification',async()=>{
 const a=createOrder('owner','duplicate-response','duplicate-response',order);const claim=beginCharge(a.reference,'owner');
 await submitClaimed(claim.row,{},async()=>({responseCode:'3',reasonCode:'11',transactionId:'3456'}),async()=>{throw new Error('unavailable');});
 assert.equal(readOrder(a.reference).state,'pending');assert.equal(beginCharge(a.reference,'owner').claimed,false);
});
