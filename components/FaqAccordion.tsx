import { ChevronDown } from "lucide-react";

export type Faq = { q: string; a: React.ReactNode; plain: string };

/** Accessible accordion built on <details>, so it works without JavaScript. */
export default function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-charcoal/10 rounded-3xl bg-white px-5 shadow-soft ring-1 ring-charcoal/5 sm:px-7">
      {items.map((f) => (
        <details key={f.q} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown
              className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="pb-5 text-muted">{f.a}</div>
        </details>
      ))}
    </div>
  );
}
