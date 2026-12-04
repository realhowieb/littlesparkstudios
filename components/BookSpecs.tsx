import { BookOpen, Palette, Ruler, Sparkles } from "lucide-react";

const SPECS = [
  {
    icon: Ruler,
    title: '8.5" x 11" Large Format',
    text: "Plenty of room for little hands and big crayons.",
    tint: "bg-sky/15 text-sky-700",
  },
  {
    icon: BookOpen,
    title: "Single-Sided Pages",
    text: "Blank backs help protect the next coloring picture. Use a protective sheet with markers.",
    tint: "bg-coral/15 text-rose-600",
  },
  {
    icon: Palette,
    title: "Bold, Friendly Outlines",
    text: "Thick, simple lines designed for ages 2–6.",
    tint: "bg-sunflower/20 text-amber-700",
  },
  {
    icon: Sparkles,
    title: "Alphabet & Vocabulary Builder",
    text: "Every letter pairs with positive words and pictures.",
    tint: "bg-mint/20 text-emerald-700",
  },
];

export default function BookSpecs() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {SPECS.map(({ icon: Icon, title, text, tint }) => (
        <li key={title} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-charcoal/5">
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tint}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-base font-semibold leading-snug">{title}</h3>
            <p className="mt-0.5 text-sm text-muted">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
