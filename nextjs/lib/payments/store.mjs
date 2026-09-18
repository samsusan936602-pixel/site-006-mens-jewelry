import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, chmodSync } from 'node:fs';
import { dirname } from 'node:path';
import { randomBytes } from 'node:crypto';

let current;
export function database() {
  if(current) return current;
  const path=process.env.PAYMENT_DB_PATH||'/var/lib/qelora-payments/orders.sqlite';
  mkdirSync(dirname(path),{recursive:true,mode:0o700});
  current=new DatabaseSync(path);chmodSync(path,0o600);
  current.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS orders (
      reference TEXT PRIMARY KEY, owner TEXT NOT NULL, checkout_key TEXT UNIQUE NOT NULL,
      fingerprint TEXT NOT NULL, data TEXT NOT NULL, state TEXT NOT NULL DEFAULT 'ready',
      transaction_id TEXT UNIQUE, response_code TEXT, created INTEGER NOT NULL, expires INTEGER NOT NULL,
      updated INTEGER NOT NULL, checked INTEGER NOT NULL DEFAULT 0);
    CREATE INDEX IF NOT EXISTS orders_owner ON orders(owner,created);
    CREATE TABLE IF NOT EXISTS webhook_queue (
      id TEXT PRIMARY KEY,event_type TEXT NOT NULL, transaction_id TEXT NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0, next_at INTEGER NOT NULL DEFAULT 0,
      done INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS payment_events (
      id INTEGER PRIMARY KEY, event_key TEXT UNIQUE NOT NULL, received_at TEXT NOT NULL,
      event_type TEXT NOT NULL, reference TEXT, transaction_id TEXT,response_code TEXT,
      amount INTEGER,status TEXT NOT NULL,logged INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS payment_transactions (
      id TEXT PRIMARY KEY,reference TEXT NOT NULL,parent_id TEXT,status TEXT NOT NULL,amount INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS notification_outbox (
      id INTEGER PRIMARY KEY,event_key TEXT UNIQUE NOT NULL, reference TEXT NOT NULL,
      status TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 0,next_at INTEGER NOT NULL DEFAULT 0,done INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS rate_limits (key TEXT PRIMARY KEY,count INTEGER NOT NULL,until_at INTEGER NOT NULL);
  `);
  return current;
}
export function closeDatabase(){current?.close();current=undefined;}
export function atomic(fn) {
  const db=database();db.exec('BEGIN IMMEDIATE');
  try {const result=fn(db);db.exec('COMMIT');return result;} catch(error){db.exec('ROLLBACK');throw error;}
}
export function readOrder(reference) {
  const row=database().prepare('SELECT * FROM orders WHERE reference=?').get(reference);
  return row?{...row,order:JSON.parse(row.data)}:null;
}
export function createOrder(owner,key,fp,order) {
  return atomic(db=>{
    const old=db.prepare('SELECT reference,fingerprint FROM orders WHERE checkout_key=?').get(`${owner}:${key}`);
    if(old){if(old.fingerprint!==fp) throw new Error('idempotency_conflict');return readOrder(old.reference);}
    const active=db.prepare("SELECT reference FROM orders WHERE owner=? AND fingerprint=? AND (state IN ('submitting','pending','held','authorized') OR (state='ready' AND expires>?)) ORDER BY created DESC LIMIT 1").get(owner,fp,Date.now());
    if(active) return readOrder(active.reference);
    const reference='QLR-'+randomBytes(8).toString('hex').toUpperCase(),now=Date.now();
    const data={...order,reference};
    db.prepare('INSERT INTO orders(reference,owner,checkout_key,fingerprint,data,created,expires,updated) VALUES(?,?,?,?,?,?,?,?)').run(reference,owner,`${owner}:${key}`,fp,JSON.stringify(data),now,now+900000,now);
    return readOrder(reference);
  });
}
export function beginCharge(reference,owner) {
  return atomic(db=>{
    const row=readOrder(reference);
    if(!row||row.owner!==owner) throw new Error('not_found');
    if(row.state!=='ready') return {claimed:false,row};
    if(row.expires<=Date.now()) {db.prepare("UPDATE orders SET state='expired',updated=? WHERE reference=?").run(Date.now(),reference);return {claimed:false,row:readOrder(reference)};}
    db.prepare("UPDATE orders SET state='submitting',updated=? WHERE reference=? AND state='ready'").run(Date.now(),reference);
    return {claimed:true,row:readOrder(reference)};
  });
}
export function recordResponse(reference,state,transactionId,responseCode) {
  return atomic(db=>{
    db.prepare("UPDATE orders SET state=?,transaction_id=COALESCE(?,transaction_id),response_code=?,updated=? WHERE reference=? AND state IN ('submitting','pending')").run(state,transactionId||null,responseCode||null,Date.now(),reference);
    const row=readOrder(reference);
    recordEvent(db,{key:`${reference}:response`,type:'payment.response',reference,transactionId:transactionId||null,responseCode:responseCode||null,amount:row.order.total,status:row.state});
    if(state==='held')db.prepare('INSERT OR IGNORE INTO notification_outbox(event_key,reference,status) VALUES(?,?,?)').run(`${reference}:held`,reference,'held');
    return row;
  });
}
export function enqueueWebhook(event) {
  database().prepare('INSERT OR IGNORE INTO webhook_queue(id,event_type,transaction_id,created) VALUES(?,?,?,?)').run(event.id,event.eventType,event.transactionId,Date.now());
}
export function recordEvent(db,event) {
  db.prepare('INSERT OR IGNORE INTO payment_events(event_key,received_at,event_type,reference,transaction_id,response_code,amount,status) VALUES(?,?,?,?,?,?,?,?)').run(event.key,new Date().toISOString(),event.type,event.reference??null,event.transactionId??null,event.responseCode??null,event.amount??null,event.status);
}
export function rateLimit(key,max,seconds) {
  return atomic(db=>{
    const now=Date.now();db.prepare('DELETE FROM rate_limits WHERE until_at<?').run(now);
    db.prepare('INSERT INTO rate_limits(key,count,until_at) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET count=count+1').run(key,now+seconds*1000);
    return db.prepare('SELECT count FROM rate_limits WHERE key=?').get(key).count<=max;
  });
}
