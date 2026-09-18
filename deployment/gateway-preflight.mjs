import { readFileSync,writeFileSync,chmodSync } from 'node:fs';
// Run only on the server as root; credentials never leave this process except to the gateway.
const path='/etc/qelora/payments.env';
for(const line of readFileSync(path,'utf8').split(/\r?\n/)){const split=line.indexOf('=');if(split>0)process.env[line.slice(0,split)]=line.slice(split+1);}
const authentication={name:process.env.AUTHORIZENET_API_LOGIN_ID,transactionKey:process.env.AUTHORIZENET_TRANSACTION_KEY};
async function rpc(name,body={}) {
 const r=await fetch('https://api.authorize.net/xml/v1/request.api',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(18000),body:JSON.stringify({[name]:{merchantAuthentication:authentication,...body}})});
 const d=JSON.parse((await r.text()).replace(/^\uFEFF/,''));
 if(d.messages?.resultCode!=='Ok')throw new Error(d.messages?.message?.[0]?.code||'gateway_request_failed');return d;
}
const restAuth='Basic '+Buffer.from(authentication.name+':'+authentication.transactionKey).toString('base64');
async function rest(path,method='GET',body){
 const r=await fetch('https://api.authorize.net/rest/v1/'+path,{method,headers:{Authorization:restAuth,'Content-Type':'application/json'},signal:AbortSignal.timeout(18000),...(body?{body:JSON.stringify(body)}:{})});
 const text=await r.text();if(!r.ok)throw new Error(`webhook_http_${r.status}:${text.slice(0,300)}`);return text?JSON.parse(text):{};
}
try {
 const action=process.argv[2]||'inspect';
 if(action==='inspect') {
  await rpc('authenticateTestRequest');const d=await rpc('getMerchantDetailsRequest');
  console.log(JSON.stringify({authenticated:true,isTestMode:d.isTestMode,processors:(d.processors||[]).map(p=>p.name),currencies:d.currencies,cardTypes:d.paymentMethods,marketTypes:d.marketTypes,publicKeyPresent:!!d.publicClientKey}));
  if(d.isTestMode!==false||!d.processors?.length||!d.currencies?.includes('USD')||!d.marketTypes?.includes('eCommerce'))throw new Error('merchant_preflight_failed');
  if(d.publicClientKey){
   const s=readFileSync(path,'utf8').replace(/^AUTHORIZENET_PUBLIC_CLIENT_KEY=.*\r?\n?/gm,'');writeFileSync(path,s.trimEnd()+'\nAUTHORIZENET_PUBLIC_CLIENT_KEY='+d.publicClientKey+'\n',{mode:0o640});chmodSync(path,0o640);
  }
 }
 const url='https://qeloratrading.com/api/payments/webhook';
 if(['inspect','register','ping','activate','history'].includes(action)) {
  const all=await rest('webhooks'),entries=Array.isArray(all)?all:all.webhooks??[];
  let hook=entries.find(w=>w.url===url);
  if(action==='register'&&!hook) hook=await rest('webhooks','POST',{name:'Qelora payment events',url,status:'inactive',eventTypes:['authcapture.created','void.created','refund.created','fraud.held','fraud.approved','fraud.declined'].map(e=>'net.authorize.payment.'+e)});
  if(action==='ping'){if(!hook||hook.status!=='inactive')throw new Error('inactive_webhook_required');console.log(JSON.stringify({ping:await rest(`webhooks/${hook.webhookId}/pings`,'POST')}));}
  if(action==='activate'){if(!hook)throw new Error('missing_webhook');hook=await rest(`webhooks/${hook.webhookId}`,'PUT',{status:'active'});}
  if(action==='history'&&hook){const d=await rest(`notifications?webhookId=${hook.webhookId}&limit=10`);console.log(JSON.stringify({notifications:(d.notifications??[]).filter(n=>n.webhookId===hook.webhookId).map(n=>({id:n.notificationId,status:n.deliveryStatus,eventType:n.eventType,eventDate:n.eventDate}))}));}
  console.log(JSON.stringify({webhook:hook?{id:hook.webhookId,status:hook.status,url:hook.url,eventTypes:hook.eventTypes}:null}));
 }
}catch(error){console.error(JSON.stringify({error:error.message}));process.exitCode=1;}
