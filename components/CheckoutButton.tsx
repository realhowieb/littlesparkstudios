"use client";
import { useState } from "react";
import type { ProductId } from "@/lib/digital-products";
export default function CheckoutButton({product,children,variant="primary",fullWidth=false,ariaLabel}:{product:ProductId;children:React.ReactNode;variant?:"primary"|"secondary";fullWidth?:boolean;ariaLabel?:string}){
 const [busy,setBusy]=useState(false);const [error,setError]=useState("");
 async function buy(){setBusy(true);setError("");try{const r=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({product})});const data=await r.json();if(!r.ok || !data.url)throw new Error(data.error || "Please try again.");const url=new URL(data.url);if(url.protocol!=="https:" || url.hostname!=="checkout.stripe.com")throw new Error("Checkout unavailable.");window.location.assign(data.url);}catch(e){setError(e instanceof Error?e.message:"Please try again.");setBusy(false);}}
 return <div className={fullWidth?"w-full":undefined}><button type="button" onClick={buy} disabled={busy} aria-busy={busy} aria-label={ariaLabel} className={`inline-flex min-h-11 items-center justify-center rounded-full px-4 py-3 text-sm font-semibold leading-snug transition disabled:cursor-wait disabled:opacity-60 ${fullWidth?"w-full":""} ${variant==="secondary"?"border border-charcoal/20 bg-white hover:border-charcoal hover:bg-ivory":"bg-sunflower hover:bg-[#f5b10c]"}`}>{busy?"Opening secure checkout…":children}</button>{error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}</div>;
}
