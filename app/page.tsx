import Link from "next/link";
import { Download, Star } from "lucide-react";
import AmazonButton from "@/components/AmazonButton";
import BookCover from "@/components/BookCover";
import BookSpecs from "@/components/BookSpecs";
import LookInsideModal from "@/components/LookInsideModal";
import DigitalOffer from "@/components/DigitalOffer";
import SeriesShelf from "@/components/SeriesShelf";
import FreebiesBlock from "@/components/FreebiesBlock";
import StudioBanner from "@/components/StudioBanner";
import AboutCreators from "@/components/AboutCreators";
import Section from "@/components/Section";
import { BOOK } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_80%_20%,rgb(251_191_36/0.22),transparent),radial-gradient(40%_50%_at_5%_90%,rgb(56_189_248/0.14),transparent)]"
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-semibold text-muted ring-1 ring-charcoal/10">
              <Star className="h-4 w-4 fill-sunflower text-sunflower" aria-hidden="true" />
              New from Little Spark Studios · Ages {BOOK.ages}
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
              Big Imaginations Start with a{" "}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10">Single Spark.</span>
                <span className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded-full bg-sunflower/60 sm:h-4" aria-hidden="true" />
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Discover <strong className="text-charcoal">Sade&apos;s World ABC</strong>—a joyful,
              confidence-building coloring and early-learning adventure created to help little learners
              explore letters, numbers, colors and kind words through art and play. Try the growing Sade&apos;s World collection with our free sampler.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <AmazonButton size="lg">Order on Amazon</AmazonButton>
              <a
                href="#freebies"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-charcoal/15 bg-white px-7 py-3 font-display text-lg font-semibold transition hover:border-coral hover:text-rose-600"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                Download Free Sample Pages
              </a>
            </div>
          </div>
          <BookCover />
        </div>
      </section>

      {/* Featured book */}
      <Section
        id="books"
        tone="ivory"
        eyebrow="Featured book"
        title="Sade's World ABC"
        intro="Twenty-six letters, twenty-six happy words, and a big friendly picture on every page."
      >
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="rounded-3xl bg-cream p-5 ring-1 ring-charcoal/5 sm:p-7">
            <LookInsideModal />
            <p className="mt-4 text-sm text-muted">Tap a page to see it full size.</p>
          </div>
          <div>
            <BookSpecs />
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <AmazonButton />
              <Link href="/books/sades-world-abc" className="font-semibold text-sky-700 hover:underline">
                Read more about the book
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Series */}
      <Section
        id="collection"
        eyebrow="The series"
        title="The Sade's World Collection"
        intro="One growing shelf of books that build letters, numbers and big feelings, one page at a time."
      >
        <SeriesShelf />
        <DigitalOffer />
      </Section>

      {/* Freebies */}
      <section id="freebies" className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
          <FreebiesBlock source="home-freebies" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-violet-100 p-7 sm:flex-row sm:items-center sm:p-10">
          <div><p className="text-sm font-bold uppercase tracking-widest text-violet-800">A new way to play</p><h2 className="mt-2 text-3xl font-semibold">Sade’s Music Playground</h2><p className="mt-2 max-w-lg text-muted">Play a rainbow piano, tap the drums and discover your very own rhythm. Free musical fun for little learners.</p></div>
          <Link href="/music" className="shrink-0 rounded-full bg-violet-700 px-6 py-3.5 font-display text-lg font-semibold text-white">Let’s make music →</Link>
        </div>
      </section>

      {/* LittleSpark */}
      <section id="studio" className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
          <StudioBanner />
        </div>
      </section>

      {/* About */}
      <Section id="about" tone="ivory" eyebrow="Meet the creators" title="Made with love by Howard & Sade">
        <AboutCreators />
        <Link href="/about" className="mt-8 inline-block font-semibold text-sky-700 hover:underline">
          Read our story
        </Link>
      </Section>
    </>
  );
}
