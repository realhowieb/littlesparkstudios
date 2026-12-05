import CheckoutButton from "./CheckoutButton";
import { checkoutReady } from "@/lib/payments";
import Image from "next/image";
import Link from "next/link";
import NotifyMeButton from "./NotifyMeButton";
import { BUNDLE_PRICE, DIGITAL_PRICE, CATALOG } from "@/lib/catalog";

export default function DigitalOffer() {
  const ready = checkoutReady();
  return <section id="digital-bundle" aria-labelledby="digital-bundle-title" className="mt-10 rounded-3xl bg-ivory p-6 ring-1 ring-charcoal/10 sm:p-8">
    <p className="font-semibold text-rose-600">Three-book digital collection{ready ? " · Ready to print" : " · Sales opening soon"}</p>
    <h2 id="digital-bundle-title" className="mt-2 text-2xl font-semibold sm:text-3xl">All three adventures. One printable bundle.</h2>
    <div className="mt-6 grid gap-8 md:grid-cols-2 md:items-center">
      <div className="grid grid-cols-3 items-start gap-3 sm:gap-5">
        {CATALOG.map(book => <div key={book.slug}>
          <Image src={book.cover} alt={`${book.title} cover`} width={255} height={330} className="h-auto w-full rounded-lg shadow-md" />
          <p className="mt-3 text-sm font-semibold">{book.title}</p>
        </div>)}
      </div>
      <div>
        <p className="text-3xl font-bold">{BUNDLE_PRICE}<span className="ml-2 text-base font-normal text-muted">for all three digital books</span></p>
        <p className="mt-2 text-muted">Individual printable editions: {DIGITAL_PRICE} each.</p>
        <ul className="mt-4 list-disc space-y-2 pl-5">
          <li>66 activities: 26 alphabet, 20 counting, and 20 colors, shapes and affirmations</li>
          <li>Three celebration certificates and matching color covers</li>
          <li>One bookmarked, 78-page PDF plus a separate PDF for each book</li>
          <li>A printing guide with activity page ranges</li>
        </ul>
        <p className="mt-4 text-muted">Print at home on 8.5 × 11-inch paper, single-sided. Color covers are optional. For personal and classroom use; please do not resell or share the files online.</p>
      </div>
    </div>
    <p className="mt-6 text-muted">{ready ? "Choose a book or the whole collection. Your digital download will be available after payment and emailed to you. No physical book is shipped." : "The printable collection is prepared. Purchases will open when checkout is connected. In the meantime, explore the free sampler or request one launch email."}</p>
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <Link href="/freebies" className="rounded-full bg-sunflower px-5 py-3 font-semibold">Try the free sampler</Link>
      {ready ? <CheckoutButton product="bundle">Get all three · {BUNDLE_PRICE}</CheckoutButton> : <NotifyMeButton bookTitle="the Sade's World digital collection" source="notify-digital-collection" />}
    </div>
    {ready && <div className="mt-6 grid gap-4 sm:grid-cols-3">{([{id:"abc",label:"ABC"},{id:"numbers",label:"Numbers & Counting"},{id:"colors",label:"Colors, Shapes & Affirmations"}] as const).map(p=><CheckoutButton key={p.id} product={p.id}>{p.label} · {DIGITAL_PRICE}</CheckoutButton>)}</div>}
  </section>;
}
