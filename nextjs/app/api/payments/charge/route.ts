import { NextRequest,NextResponse } from 'next/server';
import { InputError,validateOpaqueData } from '@/lib/payments/core.mjs';
import { beginCharge,readOrder,rateLimit } from '@/lib/payments/store.mjs';
import { publicOrder,submitClaimed } from '@/lib/payments/service.mjs';
import { requireOwner,requireOrigin,readJSON,paymentEnabled,NO_STORE } from '@/lib/payments/http.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function POST(request:NextRequest){
 try {
  requireOrigin(request);const owner=requireOwner(request);
  if(!paymentEnabled()) return NextResponse.json({error:'Secure payment is temporarily unavailable. Please contact support.'},{status:503,headers:NO_STORE});
  if(!rateLimit(`charge:${owner}`,5,1800)||!rateLimit(`charge-ip:${request.headers.get('x-real-ip')||'unknown'}`,30,600)) return NextResponse.json({error:'Please wait or contact support before another payment attempt.'},{status:429,headers:NO_STORE});
  const body=await readJSON(request);
  if(!body||typeof body!=='object'||Object.keys(body).some(k=>!['reference','opaqueData'].includes(k))||!/^QLR-[A-F\d]{16}$/.test(body.reference||'')) throw new InputError('Please restart checkout.');
  const row=readOrder(body.reference);if(!row||row.owner!==owner) return NextResponse.json({error:'Order not found.'},{status:404,headers:NO_STORE});
  const opaqueData=validateOpaqueData(body.opaqueData);
  const claim=beginCharge(row.reference,owner);
  if(!claim.claimed) return NextResponse.json(publicOrder(claim.row),{headers:NO_STORE});
  const result=await submitClaimed(claim.row,opaqueData);
  return NextResponse.json(result,{headers:NO_STORE});
 }catch(error){
  if(error instanceof InputError) return NextResponse.json({error:error.message,field:error.field},{status:error.field==='origin'?403:422,headers:NO_STORE});
  return NextResponse.json({error:'Your payment status could not be confirmed. Check your order status before trying again.'},{status:503,headers:NO_STORE});
 }
}
