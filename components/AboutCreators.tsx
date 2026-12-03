import { Heart } from "lucide-react";

const CREATORS = [
  { name: "Howard Brown", role: "Co-founder", initials: "HB", color: "bg-sky" },
  { name: "Sade C. Niweigha-Brown", role: "Co-founder", initials: "SN", color: "bg-coral" },
];

/** Warm founder spotlight. Edit the story here; it is used on the home page and /about. */
export default function AboutCreators({ full = false }: { full?: boolean }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <ul className="grid gap-4 sm:grid-cols-2">
        {CREATORS.map((c) => (
          <li key={c.name} className="rounded-3xl bg-white p-6 text-center shadow-soft ring-1 ring-charcoal/5">
            <span
              className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full ${c.color} font-display text-3xl font-bold text-white ring-8 ring-ivory`}
              aria-hidden="true"
            >
              {c.initials}
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold">{c.name}</h3>
            <p className="text-sm text-muted">{c.role}, Little Spark Studios</p>
          </li>
        ))}
      </ul>
      <div className="space-y-4 text-lg leading-relaxed text-muted">
        <p>
          <strong className="text-charcoal">Little Spark Studios</strong> began with a
          box of crayons and a simple wish: to give little learners books that make them feel capable,
          seen and proud of what they create.
        </p>
        <p>
          <strong className="text-charcoal">Sade&apos;s World</strong> is that wish on paper. Every page pairs
          a letter with a happy word and a big, friendly picture, so learning the alphabet feels like play
          and every finished page is something to show off.
        </p>
        {full && (
          <>
            <p>
              We design for real hands: thick outlines for crayons that wander, single-sided pages so markers
              never ruin the next picture, and a large 8.5&quot; x 11&quot; format that&apos;s easy to tear
              out and hang on the fridge.
            </p>
            <p>
              Most of all, we hope our books give families more screen-free moments together: coloring side by
              side, sounding out letters, and celebrating each small win.
            </p>
          </>
        )}
        <p className="flex items-center gap-2 font-display text-xl font-semibold text-charcoal">
          <Heart className="h-5 w-5 fill-coral text-coral" aria-hidden="true" />
          Howard &amp; Sade
        </p>
      </div>
    </div>
  );
}
