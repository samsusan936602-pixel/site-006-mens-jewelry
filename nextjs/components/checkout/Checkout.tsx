'use client';
import Script from 'next/script';
import Link from 'next/link';
import { useCallback,useEffect,useRef,useState,type FormEvent } from 'react';
import { useCart,cartTotal,type CartItem } from '@/lib/store/cart';
import { formatUSD } from '@/lib/format';

type Address={firstName:string;lastName:string;address:string;apartment:string;city:string;state:string;zip:string;country:string};
type PaymentState={reference:string;state:string;message:string;expiresAt:number;total:number;subtotal:number;shipping:number;tax:number;confirmed:boolean};
type Config={enabled:boolean;apiLoginID:string;clientKey:string};
type PaymentReply={opaqueData?:{dataDescriptor:string;dataValue:string};messages?:{resultCode:string}};
declare global {interface Window {Accept?:{dispatchData:(data:{authData:{apiLoginID:string;clientKey:string};cardData:{cardNumber:string;month:string;year:string;cardCode:string}},callback:(response:PaymentReply)=>void)=>void}}}
const emptyAddress:Address={firstName:'',lastName:'',address:'',apartment:'',city:'',state:'',zip:'',country:'US'};
const pendingOrderKey='qelora-pending-order';
const referencePattern=/^QLR-[A-F\d]{16}$/;
const activeStates=['pending','submitting','authorized','held','captured_pending_settlement'];
const cartSignature=(items:CartItem[])=>JSON.stringify(items.map(({productId,variantId,qty})=>[productId,variantId,qty]).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b))));
function rememberOrder(reference:string|null){
 try{if(reference)sessionStorage.setItem(pendingOrderKey,reference);else sessionStorage.removeItem(pendingOrderKey);return true;}catch{return false;}
}
function savedReference(){try{const value=sessionStorage.getItem(pendingOrderKey);if(value&&referencePattern.test(value))return value;rememberOrder(null);}catch{}return null;}
function validOrder(value:unknown):value is PaymentState{
 if(!value||typeof value!=='object')return false;
 const data=value as PaymentState;
 return typeof data.reference==='string'&&referencePattern.test(data.reference)&&typeof data.state==='string'&&typeof data.message==='string'&&typeof data.confirmed==='boolean'&&[data.expiresAt,data.total,data.subtotal,data.shipping,data.tax].every(Number.isFinite);
}
async function paymentRequest(url:string,signal:AbortSignal,init:RequestInit={}){
 const controller=new AbortController(),abort=()=>controller.abort();
 if(signal.aborted)controller.abort();else signal.addEventListener('abort',abort,{once:true});
 const timeout=setTimeout(abort,25000);
 try{
  const response=await fetch(url,{...init,cache:'no-store',signal:controller.signal});
  const data:unknown=await response.json();
  if(signal.aborted)throw new Error('cancelled');
  return {ok:response.ok,status:response.status,data};
 }finally{clearTimeout(timeout);signal.removeEventListener('abort',abort);}
}
const countries=[['US','United States'],['CA','Canada'],['GB','United Kingdom'],['AU','Australia'],['NZ','New Zealand'],['FR','France'],['DE','Germany'],['IE','Ireland'],['IT','Italy'],['ES','Spain'],['NL','Netherlands'],['JP','Japan'],['SG','Singapore'],['HK','Hong Kong']];
function AddressFields({prefix,value,onChange,shipping=false}:{prefix:string;value:Address;onChange:(a:Address)=>void;shipping?:boolean}){
 const change=(key:keyof Address,text:string)=>onChange({...value,[key]:key==='state'?text.toUpperCase():text});
 const fields:[keyof Address,string,string,number][]=[['firstName','First name','given-name',50],['lastName','Last name','family-name',50],['address','Street address','address-line1',50],['apartment','Apartment / suite (optional)','address-line2',30],['city','City','address-level2',40],['state','State / province','address-level1',40],['zip',value.country==='US'?'ZIP code':'Postal code','postal-code',20]];
 return <div className="grid gap-4 sm:grid-cols-2">{fields.map(([key,label,autocomplete,max])=><label key={key} className={`block text-sm ${['address','apartment'].includes(key)?'sm:col-span-2':''}`} htmlFor={`${prefix}-${key}`}>{label}<input id={`${prefix}-${key}`} autoComplete={`${prefix} ${autocomplete}`} required={key!=='apartment'} maxLength={max} pattern={value.country==='US'?(key==='state'?'[A-Za-z]{2}':key==='zip'?'(?!00000)[0-9]{5}(-[0-9]{4})?':undefined):undefined} value={value[key]} onChange={e=>change(key,e.target.value)} className="input-brand mt-2 block w-full rounded-sm" /></label>)}<label className="block text-sm sm:col-span-2" htmlFor={`${prefix}-country`}>Country<select id={`${prefix}-country`} value={value.country} onChange={e=>change('country',e.target.value)} className="input-brand mt-2 block w-full rounded-sm" autoComplete={`${prefix} country`}>{(shipping?countries.slice(0,1):countries).map(([code,name])=><option value={code} key={code}>{name}</option>)}</select></label></div>;
}
export function PaymentStatus({value,onClose}:{value:PaymentState;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const element=dialog.current;element?.showModal();return()=>element?.close();},[]);
 return <dialog ref={dialog} aria-labelledby="payment-status-title" onCancel={onClose} className="m-auto w-[calc(100%-2rem)] max-w-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] p-7 rounded-lg backdrop:bg-black/70"><h2 id="payment-status-title" className="font-display text-2xl font-semibold">{value.confirmed?'Order confirmed':value.state==='declined'?'Payment not approved':'Payment status'}</h2><p className="mt-5 leading-7" role="status">{value.message}</p><p className="mt-4 text-xs text-[var(--text-muted)]">Order reference: {value.reference}</p><button autoFocus onClick={onClose} className="btn-primary mt-7 px-6 py-3">Close</button></dialog>;
}
export default function Checkout({nonce}:{nonce:string}){
 const items=useCart(s=>s.items),clearCart=useCart(s=>s.clear),hydrated=useCart(s=>s.hydrated),hydrateCart=useCart(s=>s.hydrate);
 const [config,setConfig]=useState<Config|null>(null),[scriptReady,setScriptReady]=useState(false);
 const [step,setStep]=useState(1),[email,setEmail]=useState(''),[shipping,setShipping]=useState<Address>({...emptyAddress}),[billing,setBilling]=useState<Address>({...emptyAddress}),[same,setSame]=useState(true);
 const [order,setOrder]=useState<PaymentState|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[modal,setModal]=useState(false),[now,setNow]=useState(Date.now());
 const [recovering,setRecovering]=useState(true),[recoveryReference,setRecoveryReference]=useState<string|null>(null),[checking,setChecking]=useState(false);
 const number=useRef<HTMLInputElement>(null),month=useRef<HTMLInputElement>(null),year=useRef<HTMLInputElement>(null),cvv=useRef<HTMLInputElement>(null);
 const submitting=useRef(false),preparing=useRef(false),requestKey=useRef(''),polling=useRef(false);
 const lifecycle=useRef<AbortController|null>(null),tokenization=useRef<AbortController|null>(null),reviewedCart=useRef('');
 const submittedCart=useRef<{reference:string;signature:string}|null>(null);
 const wipeCard=useCallback(()=>{for(const ref of [number,month,year,cvv])if(ref.current)ref.current.value='';},[]);
 const acceptOrder=useCallback((data:PaymentState)=>{
  setOrder(data);setStep(3);setRecoveryReference(null);
  // A restored order is not evidence that the shopper's current cart was paid.
  const submitted=submittedCart.current;
  if(data.confirmed&&submitted?.reference===data.reference){
   if(submitted.signature===cartSignature(useCart.getState().items))clearCart();
   submittedCart.current=null;
  }
 },[clearCart]);
 const refresh=useCallback(async(reference:string,recover=false,signal=lifecycle.current?.signal)=>{
  if(!signal||signal.aborted||polling.current)return;
  polling.current=true;setChecking(true);
  try{
   const result=await paymentRequest(`/api/payments/status?reference=${encodeURIComponent(reference)}`,signal);
   if(!result.ok||!validOrder(result.data))throw new Error('status_unavailable');
   if(recover&&result.data.state==='ready'){
    // Only the order reference survives navigation; never reuse an address the UI cannot review.
    rememberOrder(null);requestKey.current='';reviewedCart.current='';
    setOrder(null);setRecoveryReference(null);setStep(1);
    setError('Please enter your contact and address details again to review your order.');
   }else{acceptOrder(result.data);setError('');}
  }catch{
   if(!signal.aborted)setError('We could not verify this order yet. Retry its status before attempting another payment, or contact support with the reference below.');
  }finally{
   polling.current=false;
   if(!signal.aborted){setChecking(false);if(recover)setRecovering(false);}
  }
 },[acceptOrder]);
 useEffect(()=>{
  hydrateCart();
  const controller=new AbortController();lifecycle.current=controller;
  void (async()=>{
   try{
    const result=await paymentRequest('/api/payments/config',controller.signal);
    const data=result.data as Config;
    if(!result.ok||!data||typeof data.enabled!=='boolean'||typeof data.apiLoginID!=='string'||typeof data.clientKey!=='string')throw new Error('config_unavailable');
    setConfig(data);
   }catch{if(!controller.signal.aborted)setError('Unable to load secure payment. Please reload this page.');}
   if(controller.signal.aborted)return;
   const reference=savedReference();
   if(reference){setRecoveryReference(reference);setStep(3);await refresh(reference,true,controller.signal);}
   else setRecovering(false);
  })();
  return()=>{controller.abort();tokenization.current?.abort();wipeCard();};
 },[hydrateCart,refresh,wipeCard]);
 useEffect(()=>{
  // Capture the actual inputs: React may clear their refs before effect cleanup.
  const fields=[number.current,month.current,year.current,cvv.current];
  const clear=()=>{for(const field of fields)if(field)field.value='';};
  const leave=()=>{clear();tokenization.current?.abort();};
  const hidden=()=>{if(document.visibilityState==='hidden')leave();};
  window.addEventListener('pagehide',leave);document.addEventListener('visibilitychange',hidden);
  return()=>{clear();window.removeEventListener('pagehide',leave);document.removeEventListener('visibilitychange',hidden);};
 },[step,order?.reference,order?.state]);
 const orderReference=order?.reference,orderState=order?.state;
 useEffect(()=>{if(!orderReference||!orderState||!activeStates.includes(orderState))return;const timer=setInterval(()=>void refresh(orderReference),5000);return()=>clearInterval(timer);},[orderReference,orderState,refresh]);
 useEffect(()=>{if(order?.state!=='ready')return;const timer=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(timer);},[order?.state]);
 const subtotal=cartTotal(items),shippingAmount=subtotal>=50?0:7.95;
 const changed=()=>{requestKey.current='';setError('');};
 async function prepare(event:FormEvent){event.preventDefault();const signal=lifecycle.current?.signal;if(preparing.current||!signal||signal.aborted)return;preparing.current=true;setError('');setBusy(true);
  const signature=cartSignature(items);
  if(!requestKey.current)requestKey.current=crypto.randomUUID();
  try {
   const result=await paymentRequest('/api/payments/session',signal,{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':requestKey.current},body:JSON.stringify({email,shipping,billing:same?shipping:billing,cart:items.map(i=>({productId:i.productId,variantId:i.variantId,qty:i.qty}))})});
   if(!result.ok||!validOrder(result.data)){
    const field=(result.data as {field?:string}|null)?.field;
    if(result.status===422){
     setError(field==='cart'?'Please check the items and quantities in your cart.':field?.endsWith('.state')?'Use a valid two-letter United States state abbreviation for US addresses.':field?.endsWith('.zip')?'Enter a valid postal code for your address.':field?.endsWith('.address')?'Check the street address; street and apartment together must fit within 60 characters.':'Please check your contact and address information.');
     if(field==='email')setStep(1);
    }else setError('We could not prepare your order. Please try again.');
    return;
   }
   if(signature!==cartSignature(useCart.getState().items)){requestKey.current='';setError('Your cart changed. Please review your order again.');return;}
   reviewedCart.current=signature;setNow(Date.now());acceptOrder(result.data);
   if(result.data.state!=='ready')rememberOrder(result.data.reference);
  }catch{if(!signal.aborted)setError('Unable to prepare your order. Please try again.');}finally{preparing.current=false;if(!signal.aborted)setBusy(false);}
 }
 async function pay(event:FormEvent){
  event.preventDefault();const signal=lifecycle.current?.signal;
  if(submitting.current||!signal||signal.aborted||!order||order.state!=='ready'||!config?.enabled||!window.Accept||Date.now()>=order.expiresAt)return;
  if(reviewedCart.current!==cartSignature(useCart.getState().items)){setOrder(null);setStep(2);requestKey.current='';wipeCard();setError('Your cart changed. Please review your order again.');return;}
  submitting.current=true;setBusy(true);setError('');
  const tokenController=new AbortController();tokenization.current=tokenController;
  try {
   const response=await new Promise<PaymentReply>((resolve,reject)=>{
    const cleanup=()=>{clearTimeout(timeout);tokenController.signal.removeEventListener('abort',cancel);};
    const cancel=()=>{cleanup();reject(new Error('cancelled'));};
    const timeout=setTimeout(cancel,20000);
    tokenController.signal.addEventListener('abort',cancel,{once:true});
    try{
     window.Accept!.dispatchData({authData:{apiLoginID:config.apiLoginID,clientKey:config.clientKey},cardData:{cardNumber:(number.current?.value||'').replace(/\s/g,''),month:month.current?.value||'',year:year.current?.value||'',cardCode:cvv.current?.value||''}},result=>{cleanup();resolve(result);});
    }catch{cleanup();reject(new Error('tokenization_unavailable'));}
   });
   wipeCard();
   if(signal.aborted||tokenController.signal.aborted)return;
   if(response.messages?.resultCode!=='Ok'||!response.opaqueData){setError('We could not validate your card. Check the details and try again.');return;}
   if(!rememberOrder(order.reference)){setError('Allow browser session storage before paying so your order status can be recovered.');return;}
   submittedCart.current={reference:order.reference,signature:reviewedCart.current};
   const pending={...order,state:'pending',message:'Your payment is being verified. Please do not submit another payment.'};
   setOrder(pending);setModal(true);
   try {
    const result=await paymentRequest('/api/payments/charge',signal,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({reference:order.reference,opaqueData:response.opaqueData})});
    if(result.ok&&validOrder(result.data))acceptOrder(result.data);
    else {await refresh(order.reference);if(!signal.aborted)setError('Check your order status before another payment attempt.');}
   }catch{if(!signal.aborted)await refresh(order.reference);}
  }catch{wipeCard();if(!signal.aborted)setError('We could not validate your card. Please enter the details again.');}
  finally{tokenization.current=null;submitting.current=false;if(!signal.aborted)setBusy(false);}
 }
 const restart=()=>{rememberOrder(null);setOrder(null);setStep(1);setModal(false);setError('');setRecoveryReference(null);requestKey.current='';reviewedCart.current='';submittedCart.current=null;wipeCard();};
 if(!hydrated||recovering)return <div className="mx-auto max-w-xl px-4 py-24"><h1 className="font-display text-3xl font-bold">Checkout</h1><p role="status" className="mt-6">Loading your checkout…</p></div>;
 if(!items.length&&!order&&!recoveryReference)return <div className="mx-auto max-w-xl px-4 py-24"><h1 className="font-display text-3xl font-bold">Your cart is empty</h1><Link href="/shop" className="btn-primary mt-8 inline-block px-6 py-3">Browse products</Link></div>;
 return <div className="mx-auto max-w-5xl px-4 py-12">
   <Script src="https://js.authorize.net/v1/Accept.js" nonce={nonce} strategy="afterInteractive" onReady={()=>setScriptReady(true)} onError={()=>setError('Unable to load secure payment. Please reload this page.')} />
   <h1 className="font-display text-3xl font-bold">Checkout</h1>
   <ol aria-label="Checkout progress" className="flex flex-wrap gap-5 my-8 text-sm">{['Contact','Shipping & billing','Secure payment'].map((s,i)=><li key={s} aria-current={step===i+1?'step':undefined} className={step===i+1?'text-[var(--accent)] font-semibold':'text-[var(--text-muted)]'}>{i+1}. {s}</li>)}</ol>
   {error&&<p role="alert" className="mb-5 border border-red-400/50 p-4 text-sm">{error}</p>}
   <div className="grid gap-8 md:grid-cols-3"><section className="md:col-span-2 border border-[var(--border)] p-6">
    {step===1&&<form className="space-y-5" onSubmit={e=>{e.preventDefault();setStep(2);setError('');}}><h2 className="text-xl font-semibold">Contact information</h2><label className="block text-sm" htmlFor="checkout-email">Email address<input id="checkout-email" autoComplete="email" type="email" required maxLength={100} value={email} onChange={e=>{changed();setEmail(e.target.value);}} className="input-brand mt-2 block w-full" /></label><button className="btn-primary w-full py-3">Continue to shipping</button></form>}
    {step===2&&<form onSubmit={prepare}><fieldset disabled={busy} className="space-y-6"><h2 className="text-xl font-semibold">United States shipping address</h2><AddressFields prefix="shipping" value={shipping} onChange={a=>{changed();setShipping(a);}} shipping /><label className="flex gap-3 items-center text-sm"><input type="checkbox" checked={same} onChange={e=>{changed();setSame(e.target.checked);}} />Billing address is the same as shipping</label>{!same&&<><h2 className="text-xl font-semibold">Billing address</h2><AddressFields prefix="billing" value={billing} onChange={a=>{changed();setBilling(a);}} /></>}<div className="flex gap-3"><button type="button" className="btn-ghost" onClick={()=>setStep(1)}>Back</button><button disabled={busy||!config} className="btn-primary flex-1 py-3 disabled:opacity-50">{busy?'Preparing order…':'Review order'}</button></div></fieldset></form>}
    {step===3&&order&&<div className="space-y-6"><h2 className="text-xl font-semibold">Secure payment</h2><p className="text-sm text-[var(--text-secondary)]">Your payment details are encrypted and processed securely.</p>
      {order.state==='ready'&&now<order.expiresAt?<><div className="text-sm border-b border-[var(--border)] pb-5"><p>{email}</p><p className="mt-2">{shipping.firstName} {shipping.lastName}</p><p>{shipping.address} {shipping.apartment}</p><p>{shipping.city}, {shipping.state} {shipping.zip}</p></div>{config&&!config.enabled&&<p role="status" className="border border-[var(--border)] p-4 text-sm">Secure payment is temporarily unavailable. Please contact support@qeloratrading.com.</p>}
      <form onSubmit={pay} className="space-y-5" autoComplete="off"><fieldset disabled={busy||!config?.enabled||!scriptReady} className="space-y-4 disabled:opacity-50"><legend className="sr-only">Payment card details</legend><label htmlFor="card-number" className="block text-sm">Card number<input ref={number} id="card-number" type="text" inputMode="numeric" autoComplete="cc-number" required maxLength={23} className="input-brand block w-full mt-2" /></label><div className="grid grid-cols-3 gap-3"><label htmlFor="card-month" className="block text-sm">Month<input ref={month} id="card-month" inputMode="numeric" autoComplete="cc-exp-month" required pattern="(0?[1-9]|1[0-2])" maxLength={2} placeholder="MM" className="input-brand block w-full mt-2" /></label><label htmlFor="card-year" className="block text-sm">Year<input ref={year} id="card-year" inputMode="numeric" autoComplete="cc-exp-year" required pattern="[0-9]{4}" maxLength={4} placeholder="YYYY" className="input-brand block w-full mt-2" /></label><label htmlFor="card-code" className="block text-sm">Security code<input ref={cvv} id="card-code" type="password" inputMode="numeric" autoComplete="cc-csc" required pattern="[0-9]{3,4}" maxLength={4} className="input-brand block w-full mt-2" /></label></div><p className="text-xs text-[var(--text-muted)]">Session expires in {Math.max(0,Math.ceil((order.expiresAt-now)/60000))} minutes.</p><button className="btn-primary w-full py-3" type="submit">{busy?'Verifying payment…':`Pay ${formatUSD(order.total/100)} & place order`}</button></fieldset><button type="button" disabled={busy} className="btn-ghost w-full" onClick={()=>{setOrder(null);setStep(2);requestKey.current='';wipeCard();}}>Edit addresses</button></form></>:<><p role="status" className="leading-7">{order.state==='ready'?'This payment session has expired. Please restart checkout.':order.message}</p><p className="text-xs text-[var(--text-muted)]">Reference: {order.reference}</p>{['declined','error','expired','ready'].includes(order.state)?<button className="btn-primary px-5 py-3" onClick={restart}>Restart checkout</button>:<button className="btn-ghost px-5 py-3" onClick={()=>void refresh(order.reference)}>Refresh payment status</button>}<p className="text-sm"><a href="mailto:support@qeloratrading.com" className="text-[var(--accent)]">Contact support</a></p></>}
    </div>}
    {step===3&&!order&&recoveryReference&&<div className="space-y-5"><h2 className="text-xl font-semibold">Check your payment status</h2><p className="text-sm">We could not recover your order yet. Please check its status before making another payment.</p><p className="text-xs">Reference: {recoveryReference}</p><button disabled={checking} onClick={()=>void refresh(recoveryReference,true)} className="btn-primary px-5 py-3">{checking?'Checking…':'Retry status check'}</button><p><a href="mailto:support@qeloratrading.com" className="text-[var(--accent)]">Contact support</a></p></div>}
    {step===3&&order&&['captured_pending_settlement','settled','voided','refunded','partial_refund'].includes(order.state)&&<Link href="/shop" onClick={restart} className="btn-primary inline-block mt-5 px-5 py-3">Continue shopping</Link>}
   </section><aside className="border border-[var(--border)] p-6 h-fit"><h2 className="text-xl font-semibold">Order summary</h2><div className="mt-5 space-y-4">{items.map(i=><div key={i.variantId} className="text-sm flex gap-3"><img src={i.image} alt="" className="w-12 h-12 object-cover" /><div className="flex-1">{i.title}<p className="text-xs text-[var(--text-muted)]">{i.variant} × {i.qty}</p></div><span>{formatUSD(i.price*i.qty)}</span></div>)}</div><dl className="border-t border-[var(--border)] mt-6 pt-5 text-sm space-y-3">{[['Subtotal',order?order.subtotal/100:subtotal],['Shipping',order?order.shipping/100:shippingAmount],['Tax',0],['Total (USD)',order?order.total/100:subtotal+shippingAmount]].map(([label,value])=><div key={label} className="flex justify-between"><dt>{label}</dt><dd>{formatUSD(Number(value))}</dd></div>)}</dl>{(!order||order.state==='ready')&&<Link href="/cart" className="inline-block mt-5 text-sm text-[var(--accent)]">Edit cart</Link>}</aside></div>
   {modal&&order&&<PaymentStatus value={order} onClose={()=>setModal(false)} />}
 </div>;
}
