import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-display text-7xl font-bold text-sunflower">404</p>
      <h1 className="mt-4 text-3xl font-semibold">This page wandered off to color</h1>
      <p className="mt-3 text-muted">Let&apos;s get you back to the bookshelf.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-sunflower px-6 py-3 font-display font-semibold">
        Go home
      </Link>
    </div>
  );
}
