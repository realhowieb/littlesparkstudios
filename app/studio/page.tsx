import type { Metadata } from "next";
import StudioBanner from "@/components/StudioBanner";
import Section from "@/components/Section";
import { LITTLESPARK_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "LittleSpark Studio",
  description:
    "LittleSpark makes custom printable coloring pages, name tracing sheets and short illustrated bedtime stories for your child, ready as a PDF.",
  alternates: { canonical: "/studio" },
};

const STEPS = [
  ["Tell us who it's for", "Add your child's name and age so pages fit how they draw and read."],
  ["Describe an idea", "“A bunny astronaut,” “my name,” or “a story about being brave.”"],
  ["Print the PDF", "Every page is US Letter size and ready for the printer."],
];

export default function StudioPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-16">
        <StudioBanner />
      </div>
      <Section eyebrow="How it works" title="Three steps to a page they'll love">
        <ol className="grid gap-4 sm:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="rounded-3xl bg-ivory p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sunflower font-display text-lg font-bold">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold">{t}</h3>
              <p className="mt-1 text-muted">{d}</p>
            </li>
          ))}
        </ol>
        <a
          href={LITTLESPARK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex rounded-full bg-charcoal px-7 py-3.5 font-display text-lg font-semibold text-white transition hover:-translate-y-0.5"
        >
          Try LittleSpark now
        </a>
      </Section>
    </>
  );
}
