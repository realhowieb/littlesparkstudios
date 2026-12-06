import { Check, Download, Printer, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CheckoutButton from "./CheckoutButton";
import NotifyMeButton from "./NotifyMeButton";
import { checkoutReady } from "@/lib/payments";
import { BUNDLE_PRICE, DIGITAL_PRICE, CATALOG } from "@/lib/catalog";

const EDITIONS = [
  { product: "abc", name: "ABC", description: "26 letter adventures" },
  { product: "numbers", name: "Numbers & Counting", description: "Count and trace 1–20" },
  { product: "colors", name: "Colors, Shapes & Affirmations", description: "20 ways to create and grow" },
] as const;

export default function DigitalOffer() {
  const ready = checkoutReady();
  return <section id="digital-bundle" aria-labelledby="digital-bundle-title" className="mt-12 overflow-hidden rounded-[2rem] bg-ivory ring-1 ring-charcoal/10">
    <div className="px-5 pb-7 pt-7 sm:px-8 sm:pt-9 lg:px-10">
      <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
        <span className="inline-flex items-center gap-2 text-sunflower-dark"><Sparkles aria-hidden="true" className="h-4 w-4" />The printable collection</span>
        <span className="rounded-full bg-white px-3 py-1 text-muted ring-1 ring-charcoal/5">{ready ? "Ready to print" : "Coming soon"}</span>
      </div>
      <h2 id="digital-bundle-title" className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">A whole little world.<br className="hidden sm:block" /> One happy bundle.</h2>
      <p className="mt-3 max-w-2xl text-muted">Letters, numbers, colors and kind words. Pick a favorite, or bring home all three adventures.</p>
    </div>

    <div className="grid items-start gap-6 px-5 pb-7 sm:px-8 sm:pb-9 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,1fr)] lg:gap-8 lg:px-10">
      <div>
        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {CATALOG.map((book, i) => {
            const edition = EDITIONS[i];
            return <article key={book.slug} aria-labelledby={`digital-${edition.product}`} className="flex items-center gap-4 rounded-2xl border border-charcoal/10 bg-white p-4 sm:h-full sm:flex-col sm:items-stretch sm:gap-0 sm:p-4">
              <Link href={`/books/${book.slug}`} className="block w-20 shrink-0 self-center sm:mb-4 sm:w-full sm:max-w-32">
                <Image src={book.cover} alt={`${book.title} cover`} width={255} height={330} className="aspect-[8.5/11] h-auto w-full rounded-md object-cover shadow-soft" />
              </Link>
              <div className="min-w-0 flex-1 sm:flex sm:flex-col">
                <h3 id={`digital-${edition.product}`} className="font-display text-lg font-semibold leading-snug sm:min-h-[4.125rem]">{edition.name}</h3>
                <p className="mb-4 mt-1 text-xs leading-relaxed text-muted sm:min-h-9">{edition.description}</p>
                {ready ? <div className="mt-auto"><CheckoutButton product={edition.product} variant="secondary" fullWidth ariaLabel={`Buy ${book.title} digital PDF for ${DIGITAL_PRICE}`}>PDF · {DIGITAL_PRICE}</CheckoutButton></div> : <p className="mt-auto text-sm font-semibold">{DIGITAL_PRICE} · Coming soon</p>}
              </div>
            </article>;
          })}
        </div>
        <p className="mt-4 text-center text-xs leading-relaxed text-muted">Choose one PDF above, or save with the complete collection.</p>
      </div>

      <aside aria-label="Complete digital collection" className="order-first rounded-2xl border-2 border-mint/60 bg-white p-5 shadow-soft sm:p-6 lg:order-last">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-mint/20 px-3 py-1 text-xs font-bold text-charcoal">BEST VALUE</span>
          <span className="text-sm font-semibold text-muted">Save $4.98</span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold">All three adventures</h3>
        <div className="mt-3 flex items-baseline gap-3"><p className="text-4xl font-bold tracking-tight">{BUNDLE_PRICE}</p><span className="text-sm text-muted"><s>$14.97</s> separately</span></div>
        <p className="mt-1 text-sm text-muted">One-time purchase. Yours to print again.</p>
        <ul className="my-5 space-y-3 text-sm leading-relaxed">
          {["66 activities across all three books", "Three celebration certificates", "Combined PDF + separate book PDFs", "Easy printing guide included"].map(item => <li key={item} className="flex gap-2.5"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-charcoal" /><span>{item}</span></li>)}
        </ul>
        {ready ? <CheckoutButton product="bundle" fullWidth>Get the whole collection · {BUNDLE_PRICE}</CheckoutButton> : <NotifyMeButton bookTitle="the Sade's World digital collection" source="notify-digital-collection" />}
        <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs leading-relaxed text-muted"><Download aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />Download after payment + link by email</p>
        <p className="mt-2 text-center text-xs text-muted">Digital files only. No physical book shipped.</p>
      </aside>
    </div>

    <div className="flex flex-col gap-4 border-t border-charcoal/10 bg-white/50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
      <div className="flex items-start gap-3 text-sm text-muted"><Printer aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" /><p>Print on 8.5 × 11-inch paper, single-sided.<br /><span className="text-xs">Personal &amp; classroom use. Color covers are optional.</span></p></div>
      <Link href="/freebies" className="inline-flex min-h-11 items-center justify-center rounded-full border border-charcoal/20 bg-white px-5 py-2.5 text-sm font-semibold transition hover:border-charcoal">Try a free sampler first <span aria-hidden="true" className="ml-2">→</span></Link>
    </div>
  </section>;
}
