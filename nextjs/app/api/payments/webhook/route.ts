import { NextRequest,NextResponse } from 'next/server';
import { verifyWebhookSignature } from '@/lib/payments/core.mjs';
import { enqueueWebhook } from '@/lib/payments/store.mjs';
import { rawBody,NO_STORE } from '@/lib/payments/http.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const events=new Set(['authcapture.created','void.created','refund.created','fraud.held','fraud.approved','fraud.declined'].map(e=>'net.authorize.payment.'+e));
export async function POST(request:NextRequest){
 let body;
 try {body=await rawBody(request,65536);}catch{return new NextResponse(null,{status:413,headers:NO_STORE});}
 if(!verifyWebhookSignature(body,request.headers.get('x-anet-signature')||'',process.env.AUTHORIZENET_WEBHOOK_SIGNATURE_KEY||'')) return new NextResponse(null,{status:401,headers:NO_STORE});
 try {
  const data=JSON.parse(body.toString('utf8'));
  if(!events.has(data.eventType)) return new NextResponse(null,{status:200,headers:NO_STORE});
  if(typeof data.notificationId!=='string'||data.notificationId.length>100||!/^\d{1,25}$/.test(String(data.payload?.id??''))) return new NextResponse(null,{status:400,headers:NO_STORE});
  enqueueWebhook({id:data.notificationId,eventType:data.eventType,transactionId:String(data.payload.id)});
  // Durable queue commit happens before acknowledging; the worker handles detail queries/retries.
  return new NextResponse(null,{status:200,headers:NO_STORE});
 }catch{return new NextResponse(null,{status:503,headers:NO_STORE});}
}
