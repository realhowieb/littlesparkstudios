import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AmazonButton from "./AmazonButton";
import NotifyMeButton from "./NotifyMeButton";
import SmartImage from "./SmartImage";
import { COVER, COVER_123 } from "@/lib/site";

type Book = {
  title: string;
  blurb: string;
  status: "Available Now" | "Coming Soon" | "In Development";
  source?: string;
  art?: { bg: string; glyph: string };
  /** Real cover art, when there is some. */
  cover?: { src: string; alt: string };
};

const BOOKS: Book[] = [
  {
    title: "Sade's World ABC",
    blurb: "Letters A to Z, each paired with a happy word and a big picture to color.",
    status: "Available Now",
  },
  {
    title: "Sade's World 123: Numbers & Counting",
    blurb: "Count, color and trace from 1 to 20 with friendly things to find on every page.",
    status: "Coming Soon",
    source: "notify-sades-world-123",
    art: { bg: "#38BDF8", glyph: "123" },
    cover: COVER_123,
  },
  {
    title: "Sade's World: Colors, Shapes & Affirmations",
    blurb: "Circles, stars and rainbows, plus kind words kids can say about themselves.",
    status: "In Development",
    source: "notify-sades-world-colors-shapes",
    art: { bg: "#FB7185", glyph: "★●▲" },
  },
];

const badge: Record<Book["status"], string> = {
  "Available Now": "bg-mint text-charcoal",
  "Coming Soon": "bg-sky text-charcoal",
  "In Development": "bg-ivory text-muted ring-1 ring-charcoal/10",
};

function PlaceholderCover({ title, art }: { title: string; art: NonNullable<Book["art"]> }) {
  return (
    <div
      className="relative flex aspect-[8.5/11] w-full flex-col items-center justify-center overflow-hidden rounded-r-md rounded-l-sm p-4 text-center shadow-book"
      style={{ background: art.bg }}
      aria-hidden="true"
    >
      <div className="absolute inset-3 rounded border-2 border-dashed border-white/60" />
      <span className="font-display text-4xl font-bold text-white drop-shadow-sm">{art.glyph}</span>
      <span className="mt-2 font-display text-sm font-semibold leading-tight text-charcoal">{title}</span>
    </div>
  );
}

export default function SeriesShelf() {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {BOOKS.map((b) => (
        <li key={b.title} className="flex flex-col rounded-3xl bg-white p-5 shadow-soft ring-1 ring-charcoal/5">
          <div className="mx-auto w-40">
            {b.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={b.cover.src}
                alt={b.cover.alt}
                loading="lazy"
                width={700}
                height={906}
                className="aspect-[8.5/11] w-full rounded-r-md rounded-l-sm bg-white object-cover shadow-book"
              />
            ) : b.art ? (
              <PlaceholderCover title={b.title} art={b.art} />
            ) : (
              <SmartImage
                src={COVER.src}
                fallback={COVER.fallback}
                alt={COVER.alt}
                loading="lazy"
                className="aspect-[8.5/11] w-full rounded-r-md rounded-l-sm bg-white object-cover shadow-book"
              />
            )}
          </div>
          <span className={`mt-5 self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${badge[b.status]}`}>
            {b.status}
          </span>
          <h3 className="mt-2 font-display text-xl font-semibold leading-snug">{b.title}</h3>
          <p className="mt-1.5 flex-1 text-muted">{b.blurb}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {b.status === "Available Now" ? (
              <>
                <AmazonButton size="sm" />
                <Link
                  href="/books/sades-world-abc"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:underline"
                >
                  Details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </>
            ) : (
              <NotifyMeButton bookTitle={b.title} source={b.source!} />
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
