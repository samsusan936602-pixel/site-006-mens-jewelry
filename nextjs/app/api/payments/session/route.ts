import { NextRequest,NextResponse } from 'next/server';
import { products } from '@/lib/data/products';
import { InputError,normalizeCheckout,calculateOrder,fingerprint } from '@/lib/payments/core.mjs';
import { createOrder,rateLimit } from '@/lib/payments/store.mjs';
import { publicOrder } from '@/lib/payments/service.mjs';
import { requireOwner,requireOrigin,readJSON,NO_STORE } from '@/lib/payments/http.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function POST(request:NextRequest){
 try {
  requireOrigin(request);const owner=requireOwner(request);
  if(!rateLimit(`session:${owner}`,20,600)) return NextResponse.json({error:'Please wait before trying checkout again.'},{status:429,headers:NO_STORE});
  const key=request.headers.get('idempotency-key');if(!/^[a-f\d-]{36}$/i.test(key||'')) throw new InputError('Please restart checkout.','session');
  const body=await readJSON(request),checkout=normalizeCheckout(body),price=calculateOrder(body.cart,products),order={...price,checkout};
  if(process.env.PAYMENT_TAX_CONFIRMED!=='zero') return NextResponse.json({error:'Secure payment is temporarily unavailable.'},{status:503,headers:NO_STORE});
  const row=createOrder(owner,key,fingerprint(order),order);
  return NextResponse.json(publicOrder(row),{headers:NO_STORE});
 }catch(error){
  if(error instanceof InputError) return NextResponse.json({error:error.message,field:error.field},{status:error.field==='origin'?403:422,headers:NO_STORE});
  return NextResponse.json({error:'We could not prepare your order. Please try again.'},{status:503,headers:NO_STORE});
 }
}
