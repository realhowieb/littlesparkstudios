import { test } from 'node:test';
import assert from 'node:assert/strict';
import Stripe from 'stripe';
import { productFor } from '../lib/digital-products.ts';
import { paidOrder,eligibleProduct,downloadToken,verifyDownloadToken,checkoutReady } from '../lib/payments.ts';
process.env.DOWNLOAD_SIGNING_SECRET='test-only-secret-never-used-in-production';
const paid={metadata:{store:'littlespark',product:'bundle'},mode:'payment',status:'complete',payment_status:'paid',currency:'usd',amount_subtotal:999};
test('paid order requires store, product, amount, currency and confirmed payment',()=>{
 assert.equal(eligibleProduct(paid),'bundle');
 for(const patch of [{payment_status:'unpaid'},{status:'open'},{amount_subtotal:499},{currency:'eur'},{mode:'subscription'},{metadata:{store:'other',product:'bundle'}},{metadata:{store:'littlespark',product:'__proto__'}}]) assert.equal(eligibleProduct({...paid,...patch}),null);
});
test('client cannot choose a price or arbitrary storage path',()=>{
 assert.equal(productFor('bundle').cents,999);assert.equal(productFor('abc').cents,499);
 for(const id of ['../../secret','__proto__','constructor',null,{},'']) assert.equal(productFor(id),null);
});
test('download tokens reject altered, expired and malformed links',()=>{
 const good=downloadToken('cs_test_valid123');assert.equal(verifyDownloadToken(good),'cs_test_valid123');
 const [payload,sig]=good.split('.');assert.equal(verifyDownloadToken(payload+'.'+sig.slice(1)),null);
 assert.equal(verifyDownloadToken(downloadToken('cs_test_valid123',1)),null);
 assert.equal(verifyDownloadToken('bad'),null);assert.equal(verifyDownloadToken(good+'.extra'),null);
 assert.equal(verifyDownloadToken(downloadToken('../other')),null);
});
test('checkout stays disabled when any required configuration is absent',()=>{
 process.env.DIGITAL_CHECKOUT_ENABLED='false';assert.equal(checkoutReady(),false);
 process.env.DIGITAL_CHECKOUT_ENABLED='true';delete process.env.STRIPE_SECRET_KEY;assert.equal(checkoutReady(),false);
});
test('webhook signatures reject altered payloads and wrong secrets',()=>{
 const stripe=new Stripe('sk_test_fixture');const body=JSON.stringify({id:'evt_fixture',type:'checkout.session.completed'});
 const secret='whsec_fixture';const header=stripe.webhooks.generateTestHeaderString({payload:body,secret});
 assert.equal(stripe.webhooks.constructEvent(body,header,secret).id,'evt_fixture');
 assert.throws(()=>stripe.webhooks.constructEvent(body+' ',header,secret));assert.throws(()=>stripe.webhooks.constructEvent(body,header,'whsec_wrong'));
});

test('fulfillment checks authoritative line items, successful charge, refunds and disputes',async()=>{
 const order={...paid,line_items:{data:[{quantity:1,amount_subtotal:999}]},payment_intent:{status:'succeeded',latest_charge:{refunded:false,amount_refunded:0,disputed:false}}};
 const client=s=>({checkout:{sessions:{retrieve:async()=>s}}});
 assert.equal((await paidOrder('cs_test_order',client(order))).id,'bundle');
 for(const patch of [
  {line_items:{data:[{quantity:2,amount_subtotal:999}]}},
  {line_items:{data:[{quantity:1,amount_subtotal:499}]}},
  {payment_intent:{status:'processing',latest_charge:order.payment_intent.latest_charge}},
  ...[{refunded:true},{amount_refunded:1},{disputed:true}].map(charge=>({payment_intent:{status:'succeeded',latest_charge:{...order.payment_intent.latest_charge,...charge}}}))
 ]) assert.equal(await paidOrder('cs_test_order',client({...order,...patch})),null);
});
