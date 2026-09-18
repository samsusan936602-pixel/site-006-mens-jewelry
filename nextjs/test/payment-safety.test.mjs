import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { normalizeCheckout, calculateOrder, transactionState, verifyWebhookSignature, buildTransaction, InputError } from '../lib/payments/core.mjs';

const address = {firstName:'Test',lastName:'Buyer',address:'100 Example St',apartment:'Suite 2',city:'Salt Lake City',state:'UT',zip:'84111',country:'US'};
const checkout = { email:'test@example.com', shipping:address, billing:address, cart:[{productId:'p',variantId:'v',qty:2}] };
const catalog = [{id:'p',title:'A long product name that is longer than thirty one characters', variants:[{id:'v',title:'Silver',price:12.25,available:true}]}];
test('server prices ignore client money and apply confirmed zero tax', () => {
 const value = calculateOrder([{productId:'p',variantId:'v',qty:2,price:0}],catalog);
 assert.equal(value.subtotal,2450);assert.equal(value.shipping,795);assert.equal(value.tax,0);assert.equal(value.total,3245);
});
test('cart rejects duplicate variants, fractional quantities and empty carts',()=>{
 for (const cart of [[],[...checkout.cart,...checkout.cart],[{productId:'p',variantId:'v',qty:1.5}]]) assert.throws(()=>calculateOrder(cart,catalog),InputError);
});
test('address errors are distinguished from cart errors and actual state codes required',()=>{
 for(const [field,value] of [['state','ZZ'],['zip','00000'],['country','CA']]) {
  assert.throws(()=>normalizeCheckout({...checkout,shipping:{...address,[field]:value}}),e=>e.field===`shipping.${field}`);
 }
 assert.equal(normalizeCheckout({...checkout,billing:{...address,country:'CA',state:'ON',zip:'M5V 3A8'}}).billing.country,'CA');
});
test('unexpected card data is rejected and never included in normalized order',()=>{
 assert.throws(()=>normalizeCheckout({...checkout,cardNumber:'4111111111111111'}),InputError);
 assert.throws(()=>normalizeCheckout({...checkout,shipping:{...address,cvv:'123'}}),InputError);
});
test('transaction maps order and line items before tax/shipping in schema order',()=>{
 const req=buildTransaction({reference:'QLR-1234567890123456',...calculateOrder(checkout.cart,catalog),checkout:normalizeCheckout(checkout)}, {dataDescriptor:'COMMON.ACCEPT.INAPP.PAYMENT',dataValue:'nonce'});
 const keys=Object.keys(req);
 assert.ok(keys.indexOf('order')<keys.indexOf('lineItems')); assert.ok(keys.indexOf('lineItems')<keys.indexOf('tax'));
 assert.equal(req.order.invoiceNumber,'QLR-1234567890123456');assert.ok(req.lineItems.lineItem[0].name.length<=31);
 assert.equal(req.shipTo.address,'100 Example St, Suite 2');assert.equal(req.amount,'32.45');
 assert.ok(!JSON.stringify(req).includes('cardNumber'));
});
test('refund/void/hold cannot be mistaken for a successful capture',()=>{
 assert.equal(transactionState({transactionStatus:'refundSettledSuccessfully',responseCode:1}),'refunded');
 assert.equal(transactionState({transactionStatus:'voided',responseCode:1}),'voided');
 assert.equal(transactionState({transactionStatus:'fraudAuthorizedPendingReview',responseCode:1}),'held');
 assert.equal(transactionState({transactionStatus:'capturedPendingSettlement',responseCode:1}),'captured_pending_settlement');
 assert.equal(transactionState({transactionStatus:'settledSuccessfully',responseCode:1}),'settled');
 assert.equal(transactionState({transactionStatus:'authorizedPendingCapture',responseCode:1}),'authorized');
 assert.equal(transactionState({transactionStatus:'unknown',responseCode:1}),'pending');
});
test('webhook matches provider textual-key HMAC and rejects modified body',()=>{
 const key='ab'.repeat(64),body=Buffer.from('{"id":"1"}');
 const sig='sha512='+createHmac('sha512',Buffer.from(key,'utf8')).update(body).digest('hex');
 assert.ok(verifyWebhookSignature(body,sig,key));assert.ok(verifyWebhookSignature(body,sig.toUpperCase(),key));
 const wrongEncoding='sha512='+createHmac('sha512',Buffer.from(key,'hex')).update(body).digest('hex');assert.equal(verifyWebhookSignature(body,wrongEncoding,key),false);
 assert.equal(verifyWebhookSignature(Buffer.from('{}'),sig,key),false);assert.equal(verifyWebhookSignature(body,sig,'ab'),false);
});
