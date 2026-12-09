import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Download, Music, Sparkles } from "lucide-react";
import Section from "@/components/Section";
import SeriesShelf from "@/components/SeriesShelf";
import DigitalOffer from "@/components/DigitalOffer";
import FreebiesBlock from "@/components/FreebiesBlock";
import { CATALOG } from "@/lib/catalog";

// The home of the Sade's World series. sadesworld.com opens this page (see middleware.ts).
export const metadata: Metadata = {
  title: "Sade's World: Coloring & Early-Learning Books",
  description:
    "Meet Sade! Coloring and early-learning books for ages 2–6: ABC letters, 123 numbers and counting, and colors, shapes & affirmations. Free sampler, music playground and printable fun.",
  alternates: { canonical: "/sades-world" },
  openGraph: {
    title: "Sade's World",
    description: "Letters, numbers, colors and kind words, with Sade on every adventure.",
    images: [{ url: "/books/sades-world-123-cover-v4.png", width: 612, height: 792 }],
  },
};

const LEARN = [
  { title: "ABC", text: "Twenty-six letters, each with a happy word and a big picture to color." },
  { title: "123", text: "Count, color and trace from 1 to 20, with a find-it picture on every page." },
  { title: "Colors & Shapes", text: "Rainbows, circles and stars, plus kind words kids say about themselves." },
];

export default function SadesWorldPage() {
  const covers = CATALOG.map((b) => ({ src: b.cover, alt: `${b.title} cover`, slug: b.slug }));
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_85%_15%,rgb(56_189_248/0.20),transparent),radial-gradient(45%_55%_at_5%_85%,rgb(251_191_36/0.22),transparent)]"
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pt-16 lg:grid-cols-[1fr_1fr] lg:pb-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-semibold text-muted ring-1 ring-charcoal/10">
              <Sparkles className="h-4 w-4 text-sunflower-dark" aria-hidden="true" />
              A book series from Little Spark Studios · Ages 2–6
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
              Welcome to{" "}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10">Sade&apos;s World</span>
                <span className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded-full bg-sky/50 sm:h-4" aria-hidden="true" />
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Sade loves big pictures, bright colors and learning something new. Join her to color your way through
              letters, numbers, shapes and kind words, one happy page at a time.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#books"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sunflower px-7 py-3 font-display text-lg font-semibold text-charcoal shadow-soft transition hover:-translate-y-0.5"
              >
                <BookOpen className="h-5 w-5" aria-hidden="true" />
                See the books
              </a>
              <a
                href="#free"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-charcoal/15 bg-white px-7 py-3 font-display text-lg font-semibold transition hover:border-coral hover:text-rose-600"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                Free sample pages
              </a>
            </div>
          </div>
          <div className="relative mx-auto flex h-[260px] w-full max-w-md items-center justify-center sm:h-[420px]" aria-label="The Sade's World books">
            {covers.map((c, i) => (
              <Link
                key={c.slug}
                href={`/books/${c.slug}`}
                className={`absolute w-32 transition hover:z-30 hover:-translate-y-2 sm:w-52 ${
                  i === 0 ? "-translate-x-[5.5rem] -rotate-6 sm:-translate-x-36" : i === 1 ? "z-20" : "translate-x-[5.5rem] rotate-6 sm:translate-x-36"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.src} alt={c.alt} width={612} height={792} className="aspect-[8.5/11] w-full rounded-md bg-white object-cover shadow-book" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Section tone="ivory" eyebrow="What kids learn" title="Three books, one friendly guide">
        <ul className="grid gap-5 sm:grid-cols-3">
          {LEARN.map((l) => (
            <li key={l.title} className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-charcoal/5">
              <h3 className="font-display text-2xl font-semibold">{l.title}</h3>
              <p className="mt-2 text-muted">{l.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="books" eyebrow="The collection" title="The Sade's World books" intro="Paperbacks on Amazon, or print-at-home PDFs you can use again and again.">
        <SeriesShelf />
        <DigitalOffer />
      </Section>

      <section id="free" className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
          <FreebiesBlock source="sadesworld-page" />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-20 sm:px-6 md:grid-cols-2">
        <Link href="/music" className="group rounded-[2rem] bg-violet-100 p-7 transition hover:-translate-y-0.5 sm:p-9">
          <Music className="h-8 w-8 text-violet-800" aria-hidden="true" />
          <h2 className="mt-3 text-2xl font-semibold">Sade&apos;s Music Playground</h2>
          <p className="mt-2 text-muted">Play a rainbow piano, tap the drums and dance with Sade. Free, in the browser.</p>
          <span className="mt-4 inline-block font-semibold text-violet-800 group-hover:underline">Let&apos;s make music →</span>
        </Link>
        <Link href="/studio" className="group rounded-[2rem] bg-sky/20 p-7 transition hover:-translate-y-0.5 sm:p-9">
          <Sparkles className="h-8 w-8 text-sky-700" aria-hidden="true" />
          <h2 className="mt-3 text-2xl font-semibold">Make your own pages</h2>
          <p className="mt-2 text-muted">Custom coloring pages, tracing sheets and bedtime stories with your child&apos;s name, in LittleSpark Studio.</p>
          <span className="mt-4 inline-block font-semibold text-sky-700 group-hover:underline">Open LittleSpark Studio →</span>
        </Link>
      </section>
    </>
  );
}
