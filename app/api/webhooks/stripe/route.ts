import { NextRequest, NextResponse } from "next/server";
import { deliverOrder, stripeClient } from "@/lib/payments";
export const runtime="nodejs";
export async function POST(req:NextRequest){
 if(!process.env.STRIPE_WEBHOOK_SECRET)return new NextResponse(null,{status:503});
 let event;
 try{event=stripeClient().webhooks.constructEvent(await req.text(),req.headers.get("stripe-signature") || "",process.env.STRIPE_WEBHOOK_SECRET);}catch{return new NextResponse(null,{status:400});}
 if(event.type==="checkout.session.completed" || event.type==="checkout.session.async_payment_succeeded"){
  const session=event.data.object;
  if(session.metadata?.store==="littlespark" && session.payment_status==="paid")try{await deliverOrder(session.id);}catch{return new NextResponse(null,{status:500});}
 }
 return NextResponse.json({received:true});
}
