import { buildTransaction } from './core.mjs';
const ENDPOINT='https://api.authorize.net/xml/v1/request.api';
export class GatewayError extends Error {constructor(code){super('Payment service is unavailable.');this.code=code;}}
export async function callGateway(name,body={}) {
  const login=process.env.AUTHORIZENET_API_LOGIN_ID,secret=process.env.AUTHORIZENET_TRANSACTION_KEY;
  if(!login||!secret) throw new GatewayError('configuration');
  let response,data;
  try {
    response=await fetch(ENDPOINT,{method:'POST',redirect:'error',signal:AbortSignal.timeout(18000),cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({[name]:{merchantAuthentication:{name:login,transactionKey:secret},...body}})});
    data=JSON.parse((await response.text()).replace(/^\uFEFF/,''));
  } catch {throw new GatewayError('transport_unknown');}
  if(!response.ok) throw new GatewayError('transport_unknown');
  // A declined transaction can have messages.resultCode=Error; preserve only the minimal result.
  if(name==='createTransactionRequest'&&data.transactionResponse) return data;
  if(data.messages?.resultCode!=='Ok') throw new GatewayError(data.messages?.message?.[0]?.code||'invalid_response');
  return data;
}
export async function charge(order,opaqueData) {
  const data=await callGateway('createTransactionRequest',{refId:order.reference,transactionRequest:buildTransaction(order,opaqueData)});
  const result=data.transactionResponse;
  // Never return or persist the raw gateway response, which may contain masked card information.
  return {responseCode:String(result?.responseCode??''),reasonCode:String(result?.errors?.[0]?.errorCode??''),transactionId:/^[1-9]\d{1,24}$/.test(String(result?.transId))?String(result.transId):null};
}
export async function transactionDetails(id) {
  const {transaction:t}=await callGateway('getTransactionDetailsRequest',{transId:id});
  if(!t||String(t.transId)!==String(id)) throw new GatewayError('invalid_transaction');
  return {id:String(t.transId),reference:t.order?.invoiceNumber??'',parentId:t.refTransId?String(t.refTransId):null,
    type:t.transactionType,status:t.transactionStatus,responseCode:String(t.responseCode??''),
    amount:Math.round(Number(t.authAmount)*100),settleAmount:Math.round(Number(t.settleAmount)*100),currency:t.currencyCode??null,
  };
}
export async function recoverTransactions(references,since,rpc=callGateway){
  const wanted=new Set(references),matches=[];
  const scan=async(name,args)=>{
    for(let page=1;page<=100;page++){
      let data;
      try{data=await rpc(name,{...args,paging:{limit:1000,offset:page}});}catch(error){if(error.code==='E00040')return;throw error;}
      const entries=data.transactions??[];
      for(const t of entries)if(wanted.has(t.invoiceNumber))matches.push({id:String(t.transId),reference:t.invoiceNumber});
      if(entries.length<1000)break;
    }
  };
  await scan('getUnsettledTransactionListRequest',{});
  const missing=new Set(references.filter(ref=>!matches.some(t=>t.reference===ref)));
  if(missing.size){
    let batches;
    try{batches=await rpc('getSettledBatchListRequest',{includeStatistics:false,settlementStartDate:new Date(Math.max(since,Date.now()-30*86400000)).toISOString().slice(0,19)+'Z',settlementEndDate:new Date().toISOString().slice(0,19)+'Z'});}catch(error){if(error.code!=='E00040')throw error;}
    for(const batch of batches?.batchList??[])await scan('getTransactionListRequest',{batchId:String(batch.batchId)});
  }
  return matches;
}
export async function hostedDiagnostic(order){
  const result=await callGateway('getHostedPaymentPageRequest',{transactionRequest:buildTransaction(order),hostedPaymentSettings:{setting:[
    {settingName:'hostedPaymentReturnOptions',settingValue:JSON.stringify({showReceipt:true,url:'https://qeloratrading.com/checkout',cancelUrl:'https://qeloratrading.com/checkout'})},
    {settingName:'hostedPaymentPaymentOptions',settingValue:JSON.stringify({showCreditCard:true,showBankAccount:false,cardCodeRequired:true})},
  ]}});
  return Boolean(result.token);
}
