import { NextRequest, NextResponse } from 'next/server';
import { COOKIE,NO_STORE,cookieToken,makeCookie,paymentEnabled } from '@/lib/payments/http.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export function GET(request:NextRequest){
 const token=cookieToken(request)||makeCookie();
 const result=NextResponse.json({enabled:paymentEnabled(),apiLoginID:process.env.AUTHORIZENET_API_LOGIN_ID||'',clientKey:process.env.AUTHORIZENET_PUBLIC_CLIENT_KEY||''},{headers:NO_STORE});
 result.cookies.set(COOKIE,token,{httpOnly:true,secure:true,sameSite:'strict',path:'/',maxAge:60*60*24*30});
 return result;
}
