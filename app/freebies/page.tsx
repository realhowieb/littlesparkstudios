import type { Metadata } from "next";
import FreebiesBlock from "@/components/FreebiesBlock";
import LookInsideModal from "@/components/LookInsideModal";
import Section from "@/components/Section";
import { SAMPLER_PAGES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Printables",
  description:
    "Download the free 6-page Sade's World Collection Sampler: ABC, counting, colors, shapes and a certificate. Print at home on US Letter paper.",
  alternates: { canonical: "/freebies" },
};

export default function FreebiesPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-16">
        <FreebiesBlock source="freebies-page" />
      </div>
      <Section eyebrow="A peek at the pages" title="A little of every adventure">
        <div className="max-w-2xl">
          <LookInsideModal pages={SAMPLER_PAGES} heading="Sampler pages" />
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            ["Print at 100%", "Choose US Letter and “Actual size” so the outlines stay crisp."],
            ["Use thicker paper", "Cardstock or 32 lb paper is great for markers and paint sticks."],
            ["Count out loud", "Touch each picture as you count, then mark one circle for each."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-ivory p-5">
              <h3 className="font-display text-lg font-semibold">{t}</h3>
              <p className="mt-1 text-muted">{d}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
