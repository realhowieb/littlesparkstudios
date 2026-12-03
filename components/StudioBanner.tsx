import { ArrowUpRight, BookHeart, Brush, PenLine } from "lucide-react";
import { LITTLESPARK_URL } from "@/lib/site";

const FEATURES = [
  { icon: Brush, title: "Custom coloring pages", text: "Type an idea, like “Sade riding a dinosaur,” and print it in seconds." },
  { icon: PenLine, title: "Name tracing sheets", text: "Personalized handwriting practice with your child's own name." },
  { icon: BookHeart, title: "Illustrated bedtime stories", text: "Short stories starring your child, written for their age." },
];

export default function StudioBanner() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-charcoal px-6 py-10 text-white sm:px-10 sm:py-12">
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sky/25 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-sunflower/20 blur-3xl" aria-hidden="true" />
      <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-widest text-sunflower">
            Companion web app
          </p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Make pages starring your own little one</h2>
          <p className="mt-3 max-w-md text-white/80">
            <strong className="text-white">LittleSpark</strong> turns a couple of words into printable,
            US Letter activity pages and bedtime stories, ready as a clean PDF.
          </p>
          <a
            href={LITTLESPARK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-sunflower px-6 py-3 font-display text-lg font-semibold text-charcoal transition hover:-translate-y-0.5"
          >
            Open LittleSpark
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <ul className="grid gap-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sunflower">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="text-sm text-white/75">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
