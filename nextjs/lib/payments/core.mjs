import { createHmac, timingSafeEqual, createHash } from 'node:crypto';

export class InputError extends Error {
  constructor(message, field = '') { super(message); this.field = field; }
}
const STATES = new Set('AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY AS GU MP PR VI AA AE AP'.split(' '));
function object(value, allowed, field) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).some(k => !allowed.includes(k))) throw new InputError('Invalid checkout information.', field);
}
function text(value, max, field, optional = false) {
  if (optional && (value === undefined || value === '')) return '';
  if (typeof value !== 'string' || !value.trim() || value.trim().length > max || /[\x00-\x1f]/.test(value)) throw new InputError('Please complete this field correctly.',field);
  return value.trim();
}
export function normalizeAddress(value, prefix, usOnly = false) {
  object(value, ['firstName','lastName','address','apartment','city','state','zip','country'],prefix);
  const result = {};
  for (const [key,max] of [['firstName',50],['lastName',50],['address',50],['apartment',30],['city',40],['state',40],['zip',20],['country',2]]) result[key]=text(value[key],max,`${prefix}.${key}`,key==='apartment');
  result.country=result.country.toUpperCase(); result.state=result.state.toUpperCase();
  if (!/^[A-Z]{2}$/.test(result.country) || (usOnly && result.country!=='US')) throw new InputError('A separate United States shipping address is required.',`${prefix}.country`);
  if (result.country==='US') {
    if(!STATES.has(result.state)) throw new InputError('Use a valid two-letter United States state abbreviation.',`${prefix}.state`);
    if(!/^(?!00000)\d{5}(?:-\d{4})?$/.test(result.zip)) throw new InputError('Enter a valid United States ZIP code.',`${prefix}.zip`);
  }
  if([result.address,result.apartment].filter(Boolean).join(', ').length>60) throw new InputError('Street address and apartment must fit within 60 characters.',`${prefix}.address`);
  return result;
}
export function normalizeCheckout(value) {
  object(value,['email','shipping','billing','cart'],'checkout');
  const email=text(value.email,100,'email');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new InputError('Enter a valid email address.','email');
  return {email, shipping:normalizeAddress(value.shipping,'shipping',true),billing:normalizeAddress(value.billing,'billing')};
}
export function calculateOrder(cart,products) {
  if(!Array.isArray(cart)||!cart.length||cart.length>30) throw new InputError('Your cart must contain between 1 and 30 distinct items.','cart');
  const seen=new Set();
  const items=cart.map(line=>{
    object(line,['productId','variantId','qty','price'],'cart');
    const product=products.find(p=>p.id===line.productId),variant=product?.variants.find(v=>v.id===line.variantId);
    const key=`${line.productId}:${line.variantId}`;
    if(!variant?.available||!Number.isInteger(line.qty)||line.qty<1||line.qty>20||seen.has(key)) throw new InputError('Check the items and quantities in your cart.','cart');
    seen.add(key);
    const unitAmount=Math.round(variant.price*100);
    if(!Number.isSafeInteger(unitAmount)||unitAmount<=0) throw new InputError('This item cannot currently be purchased.','cart');
    return {productId:product.id,variantId:variant.id,title:product.title,variant:variant.title,unitAmount,qty:line.qty};
  });
  const subtotal=items.reduce((sum,i)=>sum+i.unitAmount*i.qty,0),shipping=subtotal>=5000?0:795;
  if(subtotal>99900000) throw new InputError('Please contact support for this order.','cart');
  // Merchant explicitly confirmed zero tax on 2026-09-17.
  return {items,subtotal,shipping,tax:0,total:subtotal+shipping,currency:'USD'};
}
export const money=cents=>(cents/100).toFixed(2);
function gatewayAddress(a) {
  return {firstName:a.firstName,lastName:a.lastName,address:[a.address,a.apartment].filter(Boolean).join(', '),city:a.city,state:a.state,zip:a.zip,country:a.country};
}
export function buildTransaction(order,opaqueData) {
  // Authorize.net converts JSON to an ordered XML schema. Preserve this order.
  return {transactionType:'authCaptureTransaction',amount:money(order.total),currencyCode:'USD',
    ...(opaqueData?{payment:{opaqueData}}:{}),
    order:{invoiceNumber:order.reference,description:`Qelora order ${order.reference}`},
    lineItems:{lineItem:order.items.map((item,index)=>({itemId:String(index+1),name:item.title.slice(0,31),description:item.variant.slice(0,255),quantity:item.qty,unitPrice:money(item.unitAmount),taxable:false}))},
    tax:{amount:money(order.tax),name:'Tax'},shipping:{amount:money(order.shipping),name:'Standard shipping'},
    customer:{email:order.checkout.email},billTo:gatewayAddress(order.checkout.billing),shipTo:gatewayAddress(order.checkout.shipping),
    transactionSettings:{setting:[{settingName:'duplicateWindow',settingValue:'900'}]},
  };
}
export function validateOpaqueData(value) {
  object(value,['dataDescriptor','dataValue'],'payment');
  if(value.dataDescriptor!=='COMMON.ACCEPT.INAPP.PAYMENT'||typeof value.dataValue!=='string'||value.dataValue.length<10||value.dataValue.length>2048) throw new InputError('Please enter your payment details again.','payment');
  return {dataDescriptor:value.dataDescriptor,dataValue:value.dataValue};
}
export const fingerprint=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
export function verifyWebhookSignature(body,signature,key) {
  if(!Buffer.isBuffer(body)||!/^sha512=[a-f\d]{128}$/i.test(signature??'')||!/^[a-f\d]{128}$/i.test(key??'')) return false;
  const expected=Buffer.from(signature.slice(7),'hex');
  // Provider webhook pings sign with the literal hexadecimal key string,
  // unlike the separately documented transaction-response hash convention.
  const digest=createHmac('sha512',Buffer.from(key,'utf8')).update(body).digest();
  return timingSafeEqual(digest,expected);
}
export function transactionState(t) {
  const states={authorizedPendingCapture:'authorized',capturedPendingSettlement:'captured_pending_settlement',settledSuccessfully:'settled',refundPendingSettlement:'refund_pending',refundSettledSuccessfully:'refunded',voided:'voided',declined:'declined',expired:'expired',generalError:'error',settlementError:'settlement_error',failedReview:'declined',couldNotVoid:'pending',fraudAuthorizedPendingReview:'held',fraudApprovedReview:'held',underReview:'held',FDSPendingReview:'held',FDSAuthorizedPendingReview:'held'};
  return states[t.transactionStatus]??'pending';
}
export const messages={
 pending:'Your payment is being verified. Please do not submit another payment.',
 submitting:'Your payment is being verified. Please do not submit another payment.',
 authorized:'Your payment is authorized. Your order confirmation is being verified.',
 captured_pending_settlement:'Payment approved. Your order is confirmed; settlement is pending.',
 settled:'Your payment has settled and your order is confirmed.',
 declined:'Your bank did not approve the payment. Try another card or contact your bank.',
 error:'We could not process the payment. Check your card details and try again.',
 held:'Your payment is being reviewed. Please do not submit another payment.',
 expired:'This payment session has expired. Please restart checkout.',
 ready:'Your order is ready for secure payment.',
 voided:'This payment has been voided.', refund_pending:'Your refund is being processed.',refunded:'Your refund has been processed.',partial_refund:'A partial refund has been recorded for this order.',settlement_error:'Your payment requires review. Please contact support before trying again.',
};
export function responseMessage(code) {return {'1':'Payment approved. Your order confirmation is being verified.','2':messages.declined,'3':messages.error,'4':messages.held}[String(code)]??messages.pending;}
