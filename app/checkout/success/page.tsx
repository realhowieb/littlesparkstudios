import type { Metadata } from "next";
import Link from "next/link";
import { downloadToken, paidOrder } from "@/lib/payments";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Your digital download",robots:{index:false,follow:false},referrer:"no-referrer"};
export default async function Success({searchParams}:{searchParams:Promise<{session_id?:string}>}){
 const {session_id}=await searchParams;let order=null;
 if(session_id && /^cs_(test_|live_)?[A-Za-z0-9]+$/.test(session_id))try{order=await paidOrder(session_id);}catch{}
 return <main className="mx-auto max-w-2xl px-5 py-16"><h1 className="text-4xl font-semibold">{order?"Your next adventure is ready!":"Checking your payment"}</h1>{order?<><p className="mt-5 text-lg">Thank you for purchasing {order.product.title}.</p><a className="mt-6 inline-block rounded-full bg-sunflower px-6 py-3 font-semibold" href={`/api/download?token=${encodeURIComponent(downloadToken(session_id!))}`}>Download your {order.id==="bundle"?"bundle ZIP":"book PDF"}</a><p className="mt-5">We’ll also email your download link. Print single-sided on US Letter paper at 100%. Your private link works for seven days.</p></>:<p className="mt-5">If you just paid, refresh this page in a moment or check your checkout email. Downloads become available after payment is confirmed.</p>}<p className="mt-6">Need help? Email <a className="underline" href="mailto:BookHSF@hsfinest.com">BookHSF@hsfinest.com</a>.</p><Link className="mt-6 inline-block underline" href="/books">Back to books</Link></main>;
}
