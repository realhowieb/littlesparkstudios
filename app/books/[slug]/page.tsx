import AmazonButton from "@/components/AmazonButton";
import DigitalBookPurchase from "@/components/DigitalBookPurchase";
import { checkoutReady } from "@/lib/payments";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATALOG, DIGITAL_PRICE } from "@/lib/catalog";
import LookInsideModal from "@/components/LookInsideModal";
import NotifyMeButton from "@/components/NotifyMeButton";
import Section from "@/components/Section";
export function generateStaticParams() { return CATALOG.filter(b => b.slug !== 'sades-world-abc').map(b => ({slug:b.slug})); }
async function bookFor(params: Promise<{slug:string}>) { const {slug}=await params; const book=CATALOG.find(b=>b.slug===slug); if(!book || book.slug==='sades-world-abc') notFound(); return book; }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> { const b=await bookFor(params);
 const notifyTitle=b.title; const notifySource=`notify-${b.slug}`;return {title:b.title,description:b.blurb,alternates:{canonical:`/books/${b.slug}`},openGraph:{title:b.title,description:b.blurb,images:[{url:b.cover,alt:`${b.title} cover`}]}}; }
export default async function BookPage({params}:{params:Promise<{slug:string}>}) {
 const b=await bookFor(params);
 const notifyTitle=b.title; const notifySource=`notify-${b.slug}`;
 const previews=b.previews.map((src,i)=>({id:`${b.slug}-${i}`,src,fallback:src,label:b.previewLabels[i],alt:`${b.title}: ${b.previewLabels[i]}`}));
 return <>
 <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
  <div className="mx-auto w-full max-w-xs">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={b.cover} alt={`${b.title} cover`} width={612} height={792} className="w-full rounded-xl shadow-book" /></div>
  <div><Link href="/books" className="font-semibold text-sky-700 underline">All books</Link><p className="mt-5 font-semibold text-rose-600">{b.status}</p><h1 className="mt-2 text-4xl font-semibold sm:text-5xl">{b.title}</h1><p className="mt-3 text-muted">By Real Howie B · Ages {b.ages} · 8.5 × 11 inches</p><p className="mt-5 text-lg text-muted">{b.blurb}</p><ul className="mt-5 list-disc space-y-2 pl-5">{b.details.map(d=><li key={d}>{d}</li>)}</ul><p className="mt-5 font-semibold">Digital PDF: {DIGITAL_PRICE} · {checkoutReady() ? "Available now" : "Coming soon"}</p><div className="mt-6 flex flex-wrap gap-4"><Link href="/freebies" className="rounded-full bg-sunflower px-5 py-3 font-semibold">Try the free sampler</Link><DigitalBookPurchase slug={b.slug} />{b.amazonUrl ? <AmazonButton href={b.amazonUrl} /> : <NotifyMeButton bookTitle={notifyTitle} source={notifySource} />}</div></div>
 </section>
 <Section tone="ivory" eyebrow="Look inside" title="Room to color, learn and create"><LookInsideModal pages={previews} heading={`Inside ${b.title}`} /><p className="mt-5 text-muted">Paperback activities have blank backing pages. Use crayons or colored pencils. A grown-up can read the directions aloud.</p></Section>
 </>;
}
