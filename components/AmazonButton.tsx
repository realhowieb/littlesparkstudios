import { ShoppingCart } from "lucide-react";
import { AMAZON_URL } from "@/lib/site";

type Props = {
  href?: string;
  children?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-lg",
};

/** Pill button that opens the Amazon listing in a new tab. */
export default function AmazonButton({ children = "Buy on Amazon", size = "md", className = "", href = AMAZON_URL }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-sunflower font-display font-semibold text-charcoal shadow-soft transition hover:-translate-y-0.5 hover:bg-[#f5b10c] active:translate-y-0 ${sizes[size]} ${className}`}
    >
      <ShoppingCart className="h-[1.1em] w-[1.1em]" aria-hidden="true" />
      {children}
      <span className="sr-only">(opens Amazon in a new tab)</span>
    </a>
  );
}
