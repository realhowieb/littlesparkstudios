import { NextRequest, NextResponse } from "next/server";
import { checkoutReady, storeOrigin, stripeClient, signedFile } from "@/lib/payments";
import { productFor } from "@/lib/digital-products";
export const runtime = "nodejs";
const attempts = new Map<string, {count:number;until:number}>();
export async function POST(req: NextRequest) {
  if (req.headers.get("origin") !== storeOrigin()) return NextResponse.json({error:"Invalid request"},{status:403});
  if (!checkoutReady(true)) return NextResponse.json({error:"Checkout is not available yet."},{status:503});
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown"; const now=Date.now();
  for (const [k,v] of attempts) if(v.until<now) attempts.delete(k);
  if(attempts.size>10000) return NextResponse.json({error:"Please try later."},{status:429});
  const limit=attempts.get(ip) || {count:0,until:now+60000}; attempts.set(ip,limit);
  if(++limit.count>10) return NextResponse.json({error:"Please try again in a minute."},{status:429});
  try {
    const raw=await req.text(); if(raw.length>1000)return NextResponse.json({error:"Invalid request"},{status:413});
    const body=JSON.parse(raw); const product=productFor(body.product);
    if(!product) return NextResponse.json({error:"Choose a book or bundle."},{status:400});
    const fileUrl = await signedFile(product.file);
    const fileCheck = await fetch(fileUrl, {method:"HEAD",cache:"no-store",signal:AbortSignal.timeout(10000)});
    if(!fileCheck.ok) throw new Error("Private file unavailable");
    const session=await stripeClient().checkout.sessions.create({mode:"payment",allowed_payment_method_types:["card"],line_items:[{quantity:1,price_data:{currency:"usd",unit_amount:product.cents,product_data:{name:product.title,description:"Printable digital download. Personal and classroom use. No physical book."}}}],metadata:{store:"littlespark",product:body.product},success_url:`${storeOrigin()}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,cancel_url:`${storeOrigin()}/books#digital-bundle`,custom_text:{submit:{message:"Digital download only. Your download is available after payment and sent to your checkout email."}}});
    return NextResponse.json({url:session.url},{headers:{"Cache-Control":"no-store"}});
  }catch{return NextResponse.json({error:"Unable to open checkout. Please try again."},{status:502});}
}
