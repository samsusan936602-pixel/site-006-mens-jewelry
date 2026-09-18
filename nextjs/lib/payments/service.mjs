import { database,atomic,readOrder,recordResponse,recordEvent } from './store.mjs';
import { transactionDetails,charge } from './gateway.mjs';
import { transactionState,messages } from './core.mjs';

export function publicOrder(row) {
  let state=row.state;if(state==='ready'&&row.expires<=Date.now()) state='expired';
  return {reference:row.reference,state,message:messages[state]??messages.pending,expiresAt:row.expires,
    total:row.order.total,subtotal:row.order.subtotal,shipping:row.order.shipping,tax:row.order.tax,currency:'USD',
    confirmed:['captured_pending_settlement','settled'].includes(state)};
}
export function applyTransaction(reference,transaction,eventType='transaction.verified') {
  return atomic(db=>{
    const row=readOrder(reference);if(!row) throw new Error('unmatched_order');
    const refund=transaction.type==='refundTransaction';
    if(refund) {
      if(!row.transaction_id||transaction.parentId!==row.transaction_id||!Number.isSafeInteger(transaction.amount)||transaction.amount<=0||transaction.amount>row.order.total) throw new Error('unmatched_refund');
    } else if(transaction.reference!==reference||!Number.isSafeInteger(transaction.amount)||transaction.amount!==row.order.total||!['authCaptureTransaction','authOnlyTransaction','priorAuthCaptureTransaction','voidTransaction'].includes(transaction.type)||(row.transaction_id&&transaction.id!==row.transaction_id)) throw new Error('unmatched_transaction');
    // Currency is omitted by some accounts. Preflight enforces a single USD account.
    if(transaction.currency&&transaction.currency!=='USD') throw new Error('wrong_currency');
    let state=transactionState({transactionStatus:transaction.status});
    if(state==='pending') throw new Error('unrecognized_transaction_state');
    const previous=db.prepare('SELECT status FROM payment_transactions WHERE id=?').get(transaction.id);
    if((previous?.status==='settled'&&['authorized','captured_pending_settlement','held'].includes(state))||
       (previous?.status==='refunded'&&state==='refund_pending')||
       (previous?.status==='voided'&&state!=='voided')) return publicOrder(row);
    db.prepare('INSERT INTO payment_transactions(id,reference,parent_id,status,amount) VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET status=excluded.status,amount=excluded.amount').run(transaction.id,reference,refund?transaction.parentId:null,state,transaction.amount);
    // A refund has its own status. Cancelling it cannot cancel the original sale.
    if(refund){state=db.prepare('SELECT status FROM payment_transactions WHERE id=?').get(row.transaction_id)?.status;if(!state)throw new Error('original_payment_missing');}
    const refunded=db.prepare("SELECT COALESCE(SUM(amount),0) AS total FROM payment_transactions WHERE reference=? AND parent_id IS NOT NULL AND status IN ('refunded','refund_pending')").get(reference).total;
    if(refunded>row.order.total) throw new Error('refund_total_mismatch');
    if(refunded>0) {
      const pending=db.prepare("SELECT count(*) AS n FROM payment_transactions WHERE reference=? AND status='refund_pending'").get(reference).n;
      state=refunded<row.order.total?'partial_refund':pending?'refund_pending':'refunded';
    }
    db.prepare('UPDATE orders SET state=?,transaction_id=COALESCE(transaction_id,?),response_code=?,updated=?,checked=? WHERE reference=?').run(state,refund?transaction.parentId:transaction.id,transaction.responseCode,Date.now(),Date.now(),reference);
    const key=`${transaction.id}:${transaction.status}:${transaction.amount}`;
    recordEvent(db,{key,type:eventType,reference,transactionId:transaction.id,responseCode:transaction.responseCode,amount:transaction.amount,status:state});
    if(row.state!==state) db.prepare('INSERT OR IGNORE INTO notification_outbox(event_key,reference,status) VALUES(?,?,?)').run(key,reference,state);
    return publicOrder(readOrder(reference));
  });
}
export async function reconcile(id,eventType) {
  const details=await transactionDetails(id);
  let reference=details.reference;
  if(details.parentId) reference=database().prepare('SELECT reference FROM orders WHERE transaction_id=?').get(details.parentId)?.reference;
  if(!reference||!readOrder(reference)) return false; // Another site/account transaction; never attach to a random order.
  applyTransaction(reference,details,eventType);return true;
}
export async function submitClaimed(row,opaqueData,submit=charge,detail=transactionDetails) {
  let response;
  try {response=await submit(row.order,opaqueData);} catch {
    recordResponse(row.reference,'pending',null,null);
    return publicOrder(readOrder(row.reference)); // A timeout may have charged; never automatically retry.
  }
  const code=response.responseCode;
  const state=response.reasonCode==='11'?'pending':code==='2'?'declined':code==='3'?'error':code==='4'?'held':'pending';
  recordResponse(row.reference,state,response.transactionId,code);
  if(response.transactionId) {
    try {applyTransaction(row.reference,await detail(response.transactionId));} catch { /* durable worker reconciles */ }
  }
  return publicOrder(readOrder(row.reference));
}
