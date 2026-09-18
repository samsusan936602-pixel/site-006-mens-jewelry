import { appendFile,mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { database,readOrder } from '../lib/payments/store.mjs';
import { reconcile } from '../lib/payments/service.mjs';
import { recoverTransactions } from '../lib/payments/gateway.mjs';

async function processEvents() {
  const db=database();
  for(const event of db.prepare('SELECT * FROM webhook_queue WHERE done=0 AND next_at<=? ORDER BY created LIMIT 20').all(Date.now())) {
    try {
      await reconcile(event.transaction_id,event.event_type);
      db.prepare('UPDATE webhook_queue SET done=1 WHERE id=?').run(event.id);
    }catch {
      db.prepare('UPDATE webhook_queue SET attempts=attempts+1,next_at=? WHERE id=?').run(Date.now()+Math.min(3600000,30000*2**Math.min(event.attempts,7)),event.id);
    }
  }
  // Recover known transaction IDs and poll capture/settlement independently of the browser.
  const rows=db.prepare("SELECT reference,transaction_id FROM orders WHERE transaction_id IS NOT NULL AND state IN ('submitting','pending','held','authorized','captured_pending_settlement','refund_pending','partial_refund') AND checked<? ORDER BY checked LIMIT 15").all(Date.now()-60000);
  for(const row of rows) {
    db.prepare('UPDATE orders SET checked=? WHERE reference=?').run(Date.now(),row.reference);
    try {await reconcile(row.transaction_id,'transaction.reconciled');}catch{/* next poll */}
    const refunds=db.prepare("SELECT id FROM payment_transactions WHERE reference=? AND status='refund_pending'").all(row.reference);
    for(const refund of refunds) {try{await reconcile(refund.id,'refund.reconciled');}catch{/* next poll */}}
  }
  const unknown=db.prepare("SELECT reference,created FROM orders WHERE transaction_id IS NULL AND state IN ('submitting','pending') AND checked<? ORDER BY checked LIMIT 20").all(Date.now()-300000);
  if(unknown.length){
    for(const row of unknown) db.prepare('UPDATE orders SET checked=? WHERE reference=?').run(Date.now(),row.reference);
    try{
      const matches=await recoverTransactions(unknown.map(r=>r.reference),Math.min(...unknown.map(r=>r.created))-86400000);
      for(const row of unknown){const match=matches.filter(t=>t.reference===row.reference);if(match.length===1) await reconcile(match[0].id,'transaction.recovered');}
    }catch{/* Keep payment uncertain. Never retry a charge based on an empty search. */}
    for(const row of unknown)if(Date.now()-row.created>900000&&readOrder(row.reference).state==='pending')db.prepare('INSERT OR IGNORE INTO notification_outbox(event_key,reference,status) VALUES(?,?,?)').run(`unresolved:${row.reference}`,row.reference,'manual_review_required');
  }
  // Crash between claiming and sending is deliberately fail-closed (no second charge).
  db.prepare("UPDATE orders SET state='pending' WHERE state='submitting' AND updated<?").run(Date.now()-60000);
}
async function flushEvents(){
 const path=process.env.PAYMENT_EVENT_LOG_PATH;
 if(!path)return;
 await mkdir(dirname(path),{recursive:true,mode:0o700});
 for(const e of database().prepare('SELECT * FROM payment_events WHERE logged=0 ORDER BY id LIMIT 100').all()){
   await appendFile(path,JSON.stringify({receivedAt:e.received_at,eventType:e.event_type,transactionId:e.transaction_id,reference:e.reference,responseCode:e.response_code,amount:e.amount,status:e.status})+'\n',{mode:0o600});
   database().prepare('UPDATE payment_events SET logged=1 WHERE id=?').run(e.id);
 }
}
async function notifyMerchant(){
 if(!process.env.BREVO_API_KEY||!process.env.ORDER_NOTIFICATION_EMAIL)return;
 const db=database();
 for(const e of db.prepare('SELECT * FROM notification_outbox WHERE done=0 AND next_at<=? LIMIT 5').all(Date.now())){
  const row=readOrder(e.reference);if(!row)continue;
  try {
   const data=row.order;
   const result=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',redirect:'error',signal:AbortSignal.timeout(12000),headers:{'Content-Type':'application/json','api-key':process.env.BREVO_API_KEY},body:JSON.stringify({sender:{email:'support@qeloratrading.com',name:'QELORA TRADING LLC'},to:[{email:process.env.ORDER_NOTIFICATION_EMAIL}],subject:`Order ${e.reference}: ${e.status}`,textContent:`Order: ${e.reference}\nStatus: ${e.status}\nTotal: USD ${(data.total/100).toFixed(2)}\nCustomer: ${data.checkout.email}\nItems:\n${data.items.map(i=>`${i.qty} x ${i.title} (${i.variant})`).join('\n')}\n\nOnly fulfill confirmed captured/settled orders; held, authorized and pending states are not fulfillment approval.\nShipping information is stored in the private order database.`})});
   if(!result.ok)throw new Error('notification_failed');
   db.prepare('UPDATE notification_outbox SET done=1 WHERE id=?').run(e.id);
  }catch{db.prepare('UPDATE notification_outbox SET attempts=attempts+1,next_at=? WHERE id=?').run(Date.now()+Math.min(3600000,60000*2**Math.min(e.attempts,6)),e.id);}
 }
}
export async function tick(){await processEvents();await flushEvents();await notifyMerchant();}
let stopping=false;
process.on('SIGTERM',()=>{stopping=true;});process.on('SIGINT',()=>{stopping=true;});
do {try{await tick();}catch{console.error('Payment reconciliation deferred; retry scheduled.');}if(process.argv.includes('--once'))break;await new Promise(r=>setTimeout(r,15000));}while(!stopping);
