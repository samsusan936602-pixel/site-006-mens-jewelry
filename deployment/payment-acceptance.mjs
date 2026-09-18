import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHmac,randomUUID } from 'node:crypto';
import { pathToFileURL } from 'node:url';
const root=process.argv[2]||'/var/www/qeloratrading/current';
for(const line of readFileSync('/etc/qelora/payments.env','utf8').split(/\r?\n/)){const i=line.indexOf('=');if(i>0)process.env[line.slice(0,i)]=line.slice(i+1);}
const base='http://127.0.0.1:3207',origin='https://qeloratrading.com';
const config=await fetch(base+'/api/payments/config');assert.equal(config.status,200);
const cookie=config.headers.get('set-cookie').split(';')[0];
const headers={'Content-Type':'application/json','Origin':origin,Cookie:cookie};
const post=(path,body,extra={})=>fetch(base+path,{method:'POST',headers:{...headers,...extra},body:JSON.stringify(body)});
const {products}=await (await fetch(base+'/api/products')).json();const p=products[0],v=p.variants[0];
const address={firstName:'Checkout',lastName:'Verification',address:'100 Example St',apartment:'',city:'Salt Lake City',state:'UT',zip:'84111',country:'US'};
const payload={email:'checkout-verification@example.com',shipping:address,billing:address,cart:[{productId:p.id,variantId:v.id,qty:1,price:0}]};
const idempotency={'Idempotency-Key':randomUUID()};
assert.equal((await post('/api/payments/session',payload,{'...': '',Origin:'https://wrong.example',...idempotency})).status,403);
const invalid=await post('/api/payments/session',{...payload,shipping:{...address,state:'ZZ'}},idempotency);assert.equal(invalid.status,422);assert.equal((await invalid.json()).field,'shipping.state');
const first=await post('/api/payments/session',payload,idempotency);assert.equal(first.status,200);const order=await first.json();assert.equal(order.state,'ready');assert.equal(order.tax,0);assert.equal(order.subtotal,Math.round(v.price*100));
const replay=await (await post('/api/payments/session',payload,idempotency)).json();assert.equal(replay.reference,order.reference);
assert.equal((await fetch(base+'/api/payments/status?reference='+order.reference)).status,403);
const another=await fetch(base+'/api/payments/config');const otherCookie=another.headers.get('set-cookie').split(';')[0];
assert.equal((await fetch(base+'/api/payments/status?reference='+order.reference,{headers:{Cookie:otherCookie}})).status,404);
assert.equal((await fetch(base+'/api/payments/status?reference='+order.reference,{headers:{Cookie:cookie}})).status,200);
// This verification never submits a payment nonce or calls createTransactionRequest.
const fixture=JSON.stringify({eventType:'verification.ping'});
const sig='sha512='+createHmac('sha512',process.env.AUTHORIZENET_WEBHOOK_SIGNATURE_KEY).update(fixture).digest('hex');
const webhook=signature=>fetch(origin+'/api/payments/webhook',{method:'POST',headers:{'Content-Type':'application/json','X-ANET-Signature':signature},body:fixture});
assert.equal((await webhook(sig)).status,200);assert.equal((await webhook('sha512='+'0'.repeat(128))).status,401);
assert.equal((await fetch(origin+'/checkout')).status,200);assert.equal((await fetch(origin+'/api/health')).status,200);assert.equal((await fetch(origin+'/api/stripe/webhook',{method:'POST'})).status,404);
const {readOrder,database}=await import(pathToFileURL(root+'/lib/payments/store.mjs'));
const row=readOrder(order.reference);assert.equal(row.state,'ready');assert.equal(row.transaction_id,null);
const {hostedDiagnostic}=await import(pathToFileURL(root+'/lib/payments/gateway.mjs'));
assert.equal(await hostedDiagnostic(row.order),true);
console.log(JSON.stringify({session:true,replay:true,ownerIsolation:true,serverPricing:true,addressValidation:true,webhookValid:200,webhookInvalid:401,checkout:200,health:200,stripe:404,hostedTokenContract:true,charged:false}));
// Remove only this verification's unpaid local quote; there was no financial transaction.
database().prepare("DELETE FROM orders WHERE reference=? AND state='ready' AND transaction_id IS NULL").run(order.reference);
