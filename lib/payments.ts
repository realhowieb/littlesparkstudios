import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";
import { createHmac, timingSafeEqual } from "node:crypto";
import { DIGITAL_PRODUCTS, productFor, type ProductId } from "./digital-products.ts";

export function checkoutReady(preview = false) {
  return (process.env.DIGITAL_CHECKOUT_ENABLED === "true" || (preview && process.env.DIGITAL_CHECKOUT_ENABLED === "preview")) && (process.env.DOWNLOAD_SIGNING_SECRET?.length || 0) >= 32 && ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET", "DOWNLOAD_SIGNING_SECRET", "SUPABASE_SERVICE_ROLE_KEY", "NEXT_PUBLIC_SUPABASE_URL", "RESEND_API_KEY", "RESEND_FROM_EMAIL"].every(k => !!process.env[k]);
}
export function stripeClient() { if (!process.env.STRIPE_SECRET_KEY) throw new Error("Payments unavailable"); return new Stripe(process.env.STRIPE_SECRET_KEY, { maxNetworkRetries: 2, timeout: 15000 }); }
export function storeOrigin() { return new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://littlespark.hsfinest.com").origin; }
export function downloadToken(session: string, expires = Math.floor(Date.now()/1000) + 7*86400) {
  const secret = process.env.DOWNLOAD_SIGNING_SECRET;
  if (!secret) throw new Error("Downloads unavailable");
  const payload = Buffer.from(JSON.stringify({ session, expires })).toString("base64url");
  return `${payload}.${createHmac("sha256", secret).update(payload).digest("base64url")}`;
}
export function verifyDownloadToken(token: string): string | null {
  try {
    if (token.length > 2000 || !process.env.DOWNLOAD_SIGNING_SECRET) return null;
    const [payload, signature, extra] = token.split("."); if (!payload || !signature || extra) return null;
    const expected = createHmac("sha256", process.env.DOWNLOAD_SIGNING_SECRET).update(payload).digest();
    const supplied = Buffer.from(signature, "base64url");
    if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) return null;
    const p = JSON.parse(Buffer.from(payload, "base64url").toString());
    return typeof p.session === "string" && /^cs_(test_|live_)?[A-Za-z0-9]+$/.test(p.session) && Number.isInteger(p.expires) && p.expires > Date.now()/1000 ? p.session : null;
  } catch { return null; }
}
export function eligibleProduct(session: Stripe.Checkout.Session): ProductId | null {
  const id = session.metadata?.product;
  const p = productFor(id);
  if (!p || session.metadata?.store !== "littlespark" || session.mode !== "payment" || session.status !== "complete" || session.payment_status !== "paid" || session.currency !== "usd" || session.amount_subtotal !== p.cents) return null;
  return id as ProductId;
}
export async function paidOrder(sessionId: string, stripe = stripeClient()) {
  const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["payment_intent.latest_charge", "line_items"] });
  const id = eligibleProduct(session); if (!id) return null;
  const lines = session.line_items?.data;
  if (!lines || lines.length !== 1 || lines[0].quantity !== 1 || lines[0].amount_subtotal !== DIGITAL_PRODUCTS[id].cents) return null;
  const pi = session.payment_intent;
  if (!pi || typeof pi === "string" || pi.status !== "succeeded") return null;
  const charge = pi.latest_charge;
  if (!charge || typeof charge === "string" || charge.refunded || charge.amount_refunded > 0 || charge.disputed) return null;
  return { session, id, product: DIGITAL_PRODUCTS[id] };
}
export async function signedFile(file: string) {
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {auth:{persistSession:false,autoRefreshToken:false}});
  const {data,error} = await client.storage.from("paid-printables").createSignedUrl(file, 60, {download:file});
  if (error || !data?.signedUrl) throw new Error("Download unavailable");
  return data.signedUrl;
}
export async function deliverOrder(sessionId: string) {
  const order = await paidOrder(sessionId); if (!order) throw new Error("Order not eligible");
  const email = order.session.customer_details?.email; if (!email) throw new Error("Order email unavailable");
  const url = `${storeOrigin()}/api/download?token=${encodeURIComponent(downloadToken(sessionId, order.session.created + 7*86400))}`;
  const text = `Thank you for your purchase!\n\n${order.product.title}\n\nDownload: ${url}\n\nThis private link works for 7 days. For a replacement link or download help, contact BookHSF@hsfinest.com using your purchase email. Print single-sided on US Letter paper at 100%. For personal and classroom use; do not resell or share the files online.\n\nLittle Spark Studios`;
  const r = await fetch("https://api.resend.com/emails", {method:"POST",headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,"Content-Type":"application/json","Idempotency-Key":`order-${sessionId}`},body:JSON.stringify({from:process.env.RESEND_FROM_EMAIL,to:[email],subject:"Your Sade's World digital download",text}),signal:AbortSignal.timeout(10000)});
  if (!r.ok || typeof (await r.json()).id !== "string") throw new Error("Order email failed");
}
