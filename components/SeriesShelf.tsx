import DigitalBookPurchase from "./DigitalBookPurchase";
import Link from "next/link";
import AmazonButton from "./AmazonButton";
import { CATALOG } from "@/lib/catalog";

export default function SeriesShelf() {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {CATALOG.map((book) => (
        <li key={book.slug} className="flex flex-col rounded-3xl bg-white p-5 shadow-soft ring-1 ring-charcoal/5">
          <Link href={`/books/${book.slug}`} className="mx-auto block w-40 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={book.cover} alt={`${book.title} cover`} width={612} height={792} loading="lazy" className="aspect-[8.5/11] w-full rounded-md bg-white object-cover shadow-book" />
          </Link>
          <span className="mt-5 self-start rounded-full bg-mint px-3 py-1 text-sm font-semibold">{book.status}</span>
          <h3 className="mt-3 font-display text-xl font-semibold leading-snug"><Link href={`/books/${book.slug}`} className="hover:underline">{book.title}</Link></h3>
          <p className="mt-2 flex-1 text-muted">{book.blurb}</p>
          <p className="mt-3 text-sm text-muted">Ages {book.ages} · 8.5 × 11 inches</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {(book.slug === "sades-world-abc" || book.amazonUrl) && <AmazonButton size="sm" href={book.amazonUrl ?? undefined} />}
            <DigitalBookPurchase slug={book.slug} />
            <Link href={`/books/${book.slug}`} className="rounded-full border border-charcoal/20 px-4 py-2 font-semibold hover:border-coral">Look inside</Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
