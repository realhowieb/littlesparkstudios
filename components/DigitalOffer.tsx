import Link from "next/link";
import NotifyMeButton from "./NotifyMeButton";
import { BUNDLE_PRICE, DIGITAL_PRICE } from "@/lib/catalog";

export default function DigitalOffer() {
  return <div className="mt-10 rounded-3xl bg-ivory p-6 ring-1 ring-charcoal/10 sm:p-8">
    <p className="font-semibold text-rose-600">Digital editions coming soon</p>
    <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">The whole Sade&apos;s World collection, at home</h2>
    <p className="mt-3 max-w-2xl text-lg text-muted">Printable PDFs will be {DIGITAL_PRICE} per book, or {BUNDLE_PRICE} for all three. The ABC, Numbers &amp; Counting, and Colors, Shapes &amp; Affirmations bundle is for personal and classroom use.</p>
    <p className="mt-3 text-muted">Digital checkout is not open yet. Try the free collection sampler today, or request one email when digital editions are available.</p>
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <Link href="/freebies" className="rounded-full bg-sunflower px-5 py-3 font-semibold">Try the free sampler</Link>
      <NotifyMeButton bookTitle="the Sade's World digital collection" source="notify-digital-collection" />
    </div>
  </div>;
}
