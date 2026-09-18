import { NextRequest,NextResponse } from 'next/server';
export function middleware(request:NextRequest){
 const nonce=btoa(crypto.randomUUID());
 const policy=["default-src 'self'",`script-src 'self' 'nonce-${nonce}' https://js.authorize.net`,"style-src 'self' 'unsafe-inline'","img-src 'self' data: https://cdn.shopify.com","font-src 'self'","connect-src 'self' https://api2.authorize.net https://api.authorize.net https://js.authorize.net","frame-src https://js.authorize.net https://accept.authorize.net","frame-ancestors 'none'","form-action 'self'","object-src 'none'","base-uri 'self'"].join('; ');
 const headers=new Headers(request.headers);headers.set('x-nonce',nonce);headers.set('Content-Security-Policy',policy);
 const response=NextResponse.next({request:{headers}});response.headers.set('Content-Security-Policy',policy);response.headers.set('Cache-Control','private, no-store');response.headers.set('Referrer-Policy','no-referrer');return response;
}
export const config={matcher:['/checkout/:path*']};
