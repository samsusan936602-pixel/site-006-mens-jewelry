import { DatabaseSync } from 'node:sqlite';
// Run through the service account on the server; never expose this script as an API.
const db=new DatabaseSync(process.env.PAYMENT_DB_PATH||'/var/lib/qelora-payments/orders.sqlite',{readOnly:true});
const reference=process.argv[2];
if(reference){
 if(!/^QLR-[A-F\d]{16}$/.test(reference))throw new Error('Invalid order reference');
 const row=db.prepare('SELECT reference,state,data,transaction_id FROM orders WHERE reference=?').get(reference);
 if(!row){console.log('Order not found.');process.exitCode=1;}else{const d=JSON.parse(row.data);console.log(JSON.stringify({reference:row.reference,status:row.state,transactionId:row.transaction_id,currency:d.currency,total:d.total,items:d.items,checkout:d.checkout},null,2));}
}else console.log(JSON.stringify(db.prepare('SELECT reference,state,transaction_id,created FROM orders ORDER BY created DESC LIMIT 50').all(),null,2));
db.close();
