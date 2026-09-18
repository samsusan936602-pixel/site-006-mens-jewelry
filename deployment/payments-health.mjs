import {DatabaseSync} from 'node:sqlite';
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {join} from 'node:path';
const env={};for(const line of readFileSync('/etc/qelora/payments.env','utf8').split(/\r?\n/)){const n=line.indexOf('=');if(n>0)env[line.slice(0,n)]=line.slice(n+1);}
const db=new DatabaseSync(env.PAYMENT_DB_PATH,{readOnly:true});
console.log(JSON.stringify({orders:db.prepare('SELECT state,count(*) n FROM orders GROUP BY state').all(),webhooks:db.prepare('SELECT done,count(*) n FROM webhook_queue GROUP BY done').all(),notifications:db.prepare('SELECT done,count(*) n FROM notification_outbox GROUP BY done').all(),paymentEnabled:env.PAYMENTS_ENABLED,notificationsConfigured:!!env.BREVO_API_KEY&&!!env.ORDER_NOTIFICATION_EMAIL}));db.close();
const secrets=['AUTHORIZENET_TRANSACTION_KEY','AUTHORIZENET_WEBHOOK_SIGNATURE_KEY','BREVO_API_KEY'].map(k=>env[k]).filter(Boolean);
let leak=false;
function scan(dir){for(const entry of readdirSync(dir,{withFileTypes:true})){const path=join(dir,entry.name);if(entry.isDirectory())scan(path);else if(/\.(js|json|html)$/.test(entry.name)){const body=readFileSync(path,'utf8');if(secrets.some(s=>body.includes(s)))leak=true;}}}
scan('/var/www/qeloratrading/current/.next/static');
console.log(JSON.stringify({clientSecretScan:leak?'FAIL':'PASS',dbMode:(statSync(env.PAYMENT_DB_PATH).mode&0o777).toString(8)}));if(leak)process.exitCode=1;
