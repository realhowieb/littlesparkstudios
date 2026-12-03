import Link from "next/link";

export function SparkMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="#FBBF24" />
      <path
        d="M20 7.5l2.9 8.2 8.6.3-6.8 5.3 2.4 8.3L20 24.8l-7.1 4.8 2.4-8.3-6.8-5.3 8.6-.3z"
        fill="#FFFDF9"
        stroke="#1E293B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="31" cy="9" r="2.2" fill="#FB7185" />
      <circle cx="8.5" cy="30.5" r="1.8" fill="#38BDF8" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Little Spark Studios home">
      <SparkMark className="h-9 w-9 transition-transform group-hover:rotate-12" />
      <span className="font-display text-xl font-semibold leading-none tracking-tight">
        Little Spark <span className="text-sunflower-dark">Studios</span>
      </span>
    </Link>
  );
}
