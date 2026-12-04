import { BookOpen, FileText, Printer } from "lucide-react";
import FreebieSignupForm from "./FreebieSignupForm";

const INCLUDED = [
  { icon: FileText, text: "Numbers 1, 2 & 3: count, color and trace" },
  { icon: BookOpen, text: "A \u201cLet's count with Sade\u201d guide for grown-ups" },
  { icon: Printer, text: '8.5" x 11" print-ready PDF' },
];

/** The free sampler pack offer with its sign-up form. */
export default function FreebiesBlock({ source }: { source: string }) {
  return (
    <div className="grid gap-10 rounded-[2rem] bg-gradient-to-br from-sunflower/25 via-ivory to-mint/20 p-6 ring-1 ring-charcoal/5 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
      <div>
        <p className="inline-flex rounded-full bg-white px-3 py-1 font-display text-sm font-semibold text-rose-600 ring-1 ring-coral/30">
          Free Printable Club
        </p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Get the free 5-page 123 Sampler Pack</h2>
        <p className="mt-3 text-lg text-muted">
          Try the next Sade&apos;s World book at home tonight, before it&apos;s out: say the number, count the pictures, color them in and trace.
        </p>
        <ul className="mt-5 space-y-2.5">
          {INCLUDED.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 font-medium">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sunflower-dark ring-1 ring-charcoal/5">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-3xl bg-white/70 p-5 ring-1 ring-charcoal/5 backdrop-blur sm:p-7">
        <FreebieSignupForm source={source} />
      </div>
    </div>
  );
}
