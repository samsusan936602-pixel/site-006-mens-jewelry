import { NextRequest,NextResponse } from 'next/server';
import { readOrder,rateLimit } from '@/lib/payments/store.mjs';
import { publicOrder } from '@/lib/payments/service.mjs';
import { requireOwner,NO_STORE } from '@/lib/payments/http.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export function GET(request:NextRequest){
 try {
  const owner=requireOwner(request);
  if(!rateLimit(`status:${owner}`,90,60)) return NextResponse.json({error:'Please wait.'},{status:429,headers:NO_STORE});
  const reference=request.nextUrl.searchParams.get('reference');
  const row=reference&&/^QLR-[A-F\d]{16}$/.test(reference)?readOrder(reference):null;
  if(!row||row.owner!==owner) return NextResponse.json({error:'Order not found.'},{status:404,headers:NO_STORE});
  return NextResponse.json(publicOrder(row),{headers:NO_STORE});
 } catch {return NextResponse.json({error:'Please open this order in the browser used at checkout.'},{status:403,headers:NO_STORE});}
}
