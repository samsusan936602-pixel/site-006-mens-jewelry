import {readFileSync,writeFileSync,chmodSync} from 'node:fs';
const allowed=new Set(['BREVO_API_KEY','ORDER_NOTIFICATION_EMAIL','PAYMENTS_ENABLED','MERCHANT_LIVE_VERIFIED','PAYMENT_TAX_CONFIRMED']);
const values=JSON.parse(readFileSync(0,'utf8').replace(/^\uFEFF/,''));
const path='/etc/qelora/payments.env';let contents=readFileSync(path,'utf8');
for(const [key,value]of Object.entries(values)){
 if(!allowed.has(key)||typeof value!=='string'||/[\r\n\x00]/.test(value))throw new Error('Invalid environment update.');
 contents=contents.replace(new RegExp('^'+key+'=.*\\r?\\n?','gm'),'');contents=contents.trimEnd()+'\n'+key+'='+value+'\n';
}
writeFileSync(path,contents,{mode:0o640});chmodSync(path,0o640);console.log('Payment environment updated.');
