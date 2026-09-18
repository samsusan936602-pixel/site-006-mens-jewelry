import { randomBytes,createHash } from 'node:crypto';
import { InputError } from './core.mjs';
export const COOKIE='__Host-qelora-checkout';
export const NO_STORE={'Cache-Control':'private, no-store, max-age=0','X-Content-Type-Options':'nosniff'};
export function cookieToken(request) {
  const token=request.cookies?.get(COOKIE)?.value;
  return /^[a-f\d]{64}$/.test(token??'')?token:null;
}
export const makeCookie=()=>randomBytes(32).toString('hex');
export const ownerHash=token=>createHash('sha256').update(token).digest('hex');
export function requireOwner(request) {
  const token=cookieToken(request);if(!token) throw new InputError('Please reload checkout and try again.','session');
  return ownerHash(token);
}
export function requireOrigin(request) {
  const origin=process.env.NEXT_PUBLIC_SITE_URL||'https://qeloratrading.com';
  if(request.headers.get('origin')!==origin||request.headers.get('sec-fetch-site')==='cross-site') throw new InputError('This payment request is not permitted.','origin');
}
export async function rawBody(request,limit=16384) {
  if(Number(request.headers.get('content-length')||0)>limit) throw new InputError('The request is too large.','body');
  const reader=request.body?.getReader();if(!reader) throw new InputError('Empty request.','body');
  const chunks=[];let count=0;
  while(true){const {done,value}=await reader.read();if(done)break;count+=value.length;if(count>limit){await reader.cancel();throw new InputError('The request is too large.','body');}chunks.push(Buffer.from(value));}
  return Buffer.concat(chunks);
}
export async function readJSON(request){
  if(!request.headers.get('content-type')?.startsWith('application/json')) throw new InputError('Invalid request format.','body');
  try {return JSON.parse((await rawBody(request)).toString('utf8'));} catch(error){if(error instanceof InputError)throw error;throw new InputError('Invalid request format.','body');}
}
export function paymentEnabled(){return process.env.PAYMENTS_ENABLED==='true'&&process.env.MERCHANT_LIVE_VERIFIED==='true'&&process.env.PAYMENT_TAX_CONFIRMED==='zero'&&Boolean(process.env.AUTHORIZENET_PUBLIC_CLIENT_KEY);}
