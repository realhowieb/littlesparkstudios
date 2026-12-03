/** Floating stars and crayons around the book cover. Purely decorative. */

function Star({ color, className, r = "0deg" }: { color: string; className: string; r?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`animate-float absolute ${className}`}
      style={{ ["--r" as string]: r }}
      aria-hidden="true"
    >
      <path
        d="M12 2.5l2.6 6.3 6.8.5-5.2 4.4 1.6 6.6L12 16.8l-5.8 3.5 1.6-6.6-5.2-4.4 6.8-.5z"
        fill={color}
        stroke="#1E293B"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Crayon({ color, className, r }: { color: string; className: string; r: string }) {
  return (
    <svg
      viewBox="0 0 80 18"
      className={`animate-float absolute ${className}`}
      style={{ ["--r" as string]: r, animationDelay: "-2s" }}
      aria-hidden="true"
    >
      <path d="M2 9l12-7h52a4 4 0 014 4v6a4 4 0 01-4 4H14z" fill={color} stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M2 9l6-3.5v7z" fill="#1E293B" />
      <path d="M30 2v14M56 2v14" stroke="#1E293B" strokeWidth="1.4" opacity=".35" />
    </svg>
  );
}

export default function Decorations() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <Star color="#FBBF24" className="-left-2 top-6 h-10 w-10" r="-12deg" />
      <Star color="#38BDF8" className="right-2 top-0 h-7 w-7 [animation-delay:-3s]" r="14deg" />
      <Star color="#FB7185" className="-right-4 bottom-24 h-9 w-9 [animation-delay:-1s]" r="8deg" />
      <Star color="#34D399" className="bottom-4 left-6 h-6 w-6 [animation-delay:-4s]" r="-20deg" />
      <Crayon color="#FB7185" className="-left-10 bottom-20 h-5 w-24 sm:-left-14" r="-28deg" />
      <Crayon color="#38BDF8" className="-right-8 top-16 h-5 w-20 sm:-right-12" r="32deg" />
    </div>
  );
}
