"use client";
import { useState } from "react";
import type { ProductId } from "@/lib/digital-products";
export default function CheckoutButton({product,children}:{product:ProductId;children:React.ReactNode}){
 const [busy,setBusy]=useState(false);const [error,setError]=useState("");
 async function buy(){setBusy(true);setError("");try{const r=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({product})});const data=await r.json();if(!r.ok || !data.url)throw new Error(data.error || "Please try again.");const url=new URL(data.url);if(url.protocol!=="https:" || url.hostname!=="checkout.stripe.com")throw new Error("Checkout unavailable.");window.location.assign(data.url);}catch(e){setError(e instanceof Error?e.message:"Please try again.");setBusy(false);}}
 return <div><button onClick={buy} disabled={busy} className="rounded-full bg-sunflower px-5 py-3 font-semibold disabled:opacity-60">{busy?"Opening secure checkout…":children}</button>{error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}</div>;
}
