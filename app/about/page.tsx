import type { Metadata } from "next";
import AboutCreators from "@/components/AboutCreators";
import AmazonButton from "@/components/AmazonButton";
import Section from "@/components/Section";

export const metadata: Metadata = {
  title: "About the Creators",
  description:
    "Meet Howard Brown and Sade C. Niweigha-Brown, the creators of Little Spark Studios and the Sade's World book series.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  ["Confidence first", "Every page is designed so a small child can finish it and feel proud."],
  ["Learning through play", "Letters, words and pictures work together, so practice feels like art time."],
  ["Screen-free together", "Books made for coloring side by side at the kitchen table."],
];

export default function AboutPage() {
  return (
    <>
      <Section eyebrow="About" title="The story behind Little Spark Studios">
        <AboutCreators full />
      </Section>
      <Section tone="ivory" eyebrow="What we believe" title="Every child has a spark">
        <ul className="grid gap-4 sm:grid-cols-3">
          {VALUES.map(([t, d]) => (
            <li key={t} className="rounded-3xl bg-white p-6 ring-1 ring-charcoal/5">
              <h3 className="font-display text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-muted">{d}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <AmazonButton size="lg">Get Sade&apos;s World ABC</AmazonButton>
        </div>
      </Section>
    </>
  );
}
