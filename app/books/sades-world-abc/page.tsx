import DigitalBookPurchase from "@/components/DigitalBookPurchase";
import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import AmazonButton from "@/components/AmazonButton";
import BookCover from "@/components/BookCover";
import BookSpecs from "@/components/BookSpecs";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import LookInsideModal from "@/components/LookInsideModal";
import Section from "@/components/Section";
import { AMAZON_URL, BOOK, CONTACT_EMAIL, COVER, SITE_NAME, SITE_URL } from "@/lib/site";

const PATH = `/books/${BOOK.slug}`;
const DESCRIPTION =
  "Sade's World ABC is an 8.5 x 11 alphabet coloring and early-learning book for ages 2–6. Bold outlines, single-sided pages and a happy word for every letter. Available on Amazon.";

export const metadata: Metadata = {
  title: `${BOOK.title}: Alphabet Coloring Book for Ages 2–6`,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "book",
    title: `${BOOK.title} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: PATH,
    authors: BOOK.authors,
    ...(COVER.src ? { images: [{ url: COVER.src, width: 1700, height: 2200, alt: COVER.alt }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: BOOK.title,
    description: DESCRIPTION,
    ...(COVER.src ? { images: [COVER.src] } : {}),
  },
};

const INSIDE = [
  "All 26 letters, from A to Z",
  "A positive, kid-friendly word for every letter",
  "Big, bold illustrations made for crayons and markers",
  "Single-sided illustrations with blank backs",
  "Large 8.5\" x 11\" pages that are easy to display",
];

const FAQS: Faq[] = [
  {
    q: "What paper is the book printed on?",
    plain:
      "Sade's World ABC is printed by Amazon on bright white paper, with every illustration on its own single-sided page. Crayons, colored pencils and washable markers work well; for heavy markers, slip a sheet of scrap paper behind the page.",
    a: (
      <p>
        Sade&apos;s World ABC is printed by Amazon on bright white paper, with every illustration on its own
        single-sided page. Crayons, colored pencils and washable markers work well; for heavy markers, slip a
        sheet of scrap paper behind the page.
      </p>
    ),
  },
  {
    q: "What coloring tools do you recommend?",
    plain:
      "For ages 2–3, chunky crayons or washable markers are easiest to grip. Ages 4–6 love colored pencils, twistable crayons and dot markers. Place scrap paper behind the coloring page when using markers.",
    a: (
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong className="text-charcoal">Ages 2–3:</strong> chunky crayons or washable markers that are easy to grip.
        </li>
        <li>
          <strong className="text-charcoal">Ages 4–6:</strong> colored pencils, twistable crayons and dot markers.
        </li>
        <li>Use a protective sheet behind the page when coloring with markers.</li>
      </ul>
    ),
  },
  {
    q: "What ages is it for?",
    plain:
      "It's designed for ages 2–6: toddlers enjoy the big pictures, while preschoolers and kindergarteners practice letter sounds and new words.",
    a: (
      <p>
        It&apos;s designed for ages 2–6. Toddlers enjoy the big pictures, while preschoolers and kindergarteners
        practice letter sounds and new words.
      </p>
    ),
  },
  {
    q: "Can I order copies for a classroom or in bulk?",
    plain: `Yes. You can add multiple copies to your cart on Amazon. For larger classroom, daycare or event orders${
      CONTACT_EMAIL ? `, email ${CONTACT_EMAIL}` : ", contact us"
    } and we'll help.`,
    a: (
      <p>
        Yes! You can add multiple copies to your cart on{" "}
        <a href={AMAZON_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-700 underline">
          Amazon
        </a>
        . For larger classroom, daycare or event orders,{" "}
        {CONTACT_EMAIL ? (
          <>
            email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-sky-700 underline">
              {CONTACT_EMAIL}
            </a>
          </>
        ) : (
          "get in touch"
        )}{" "}
        and we&apos;ll help.
      </p>
    ),
  },
  {
    q: "Is there a free sample I can try first?",
    plain: "Yes. Join the free Printable Club to download a free 6-page collection sampler with ABC, counting, colors, shapes and a certificate.",
    a: (
      <p>
        Yes. Join the free Printable Club to download a free 6-page collection sampler with ABC, counting, colors, shapes and a certificate.{" "}
        <Link href="/freebies" className="font-semibold text-sky-700 underline">
          Get the free pages
        </Link>
        .
      </p>
    ),
  },
];

function jsonLd() {
  const url = `${SITE_URL}${PATH}`;
  const book = {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `${url}#book`,
    name: BOOK.title,
    alternateName: `${BOOK.title}: ${BOOK.subtitle}`,
    url,
    description: DESCRIPTION,
    author: BOOK.authors.map((name) => ({ "@type": "Person", name })),
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    bookFormat: "https://schema.org/Paperback",
    inLanguage: "en",
    genre: ["Children's coloring book", "Early learning", "Alphabet"],
    audience: { "@type": "PeopleAudience", suggestedMinAge: 2, suggestedMaxAge: 6 },
    identifier: { "@type": "PropertyValue", propertyID: "ASIN", value: BOOK.asin },
    ...(COVER.src ? { image: COVER.src } : {}),
    offers: {
      "@type": "Offer",
      url: AMAZON_URL,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: "Amazon.com" },
    },
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.plain },
    })),
  };
  // Escape "<" so the JSON can't close the script tag.
  return JSON.stringify([book, faq]).replace(/</g, "\\u003c");
}

export default function BookPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <BookCover />
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            / <span>Books</span>
          </nav>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{BOOK.title}</h1>
          <p className="mt-1 font-display text-xl text-muted">{BOOK.subtitle}</p>
          <p className="mt-2 text-sm text-muted">
            By {BOOK.authors.join(" & ")} · Ages {BOOK.ages} · {BOOK.format}
          </p>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {BOOK.short} Each letter comes with a positive word and a big, friendly picture, so children connect
            sounds, words and images while they color, and finish every page feeling proud.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <AmazonButton size="lg">Buy on Amazon</AmazonButton>
            <DigitalBookPurchase slug="sades-world-abc" />
            <Link
              href="/freebies"
              className="inline-flex items-center justify-center rounded-full border-2 border-charcoal/15 bg-white px-7 py-3 font-display text-lg font-semibold hover:border-coral"
            >
              Try the free sampler
            </Link>
          </div>
        </div>
      </section>

      <Section tone="ivory" eyebrow="Inside the book" title="Made for little hands and big imaginations">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl bg-cream p-5 ring-1 ring-charcoal/5 sm:p-7">
            <LookInsideModal />
          </div>
          <div className="space-y-6">
            <ul className="space-y-2.5">
              {INSIDE.map((t) => (
                <li key={t} className="flex gap-3 text-lg">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <BookSpecs />
          </div>
        </div>
      </Section>

      <Section eyebrow="Questions" title="Frequently asked questions">
        <div className="max-w-3xl">
          <FaqAccordion items={FAQS} />
        </div>
        <div className="mt-10 rounded-3xl bg-sunflower/20 p-6 text-center sm:p-8">
          <h2 className="text-2xl font-semibold sm:text-3xl">Ready to start their ABC adventure?</h2>
          <AmazonButton size="lg" className="mt-5">
            Get Sade&apos;s World ABC on Amazon
          </AmazonButton>
        </div>
      </Section>
    </>
  );
}
