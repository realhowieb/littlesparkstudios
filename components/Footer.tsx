import Link from "next/link";
import Logo from "./Logo";
import { AMAZON_URL, LITTLESPARK_URL, NAV } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-charcoal/5 bg-ivory pb-28 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-muted">
            Joyful coloring and early-learning books that turn screen-free family time into
            confidence, creativity and a love of letters.
          </p>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold">Explore</h2>
          <ul className="mt-3 space-y-2 text-muted">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-charcoal">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold">Books & printables</h2>
          <ul className="mt-3 space-y-2 text-muted">
            <li>
              <a href={AMAZON_URL} target="_blank" rel="noopener noreferrer" className="hover:text-charcoal">
                Sade&apos;s World ABC on Amazon
              </a>
            </li>
            <li>
              <Link href="/freebies" className="hover:text-charcoal">
                Free sampler pack
              </Link>
            </li>
            <li>
              <a href={LITTLESPARK_URL} target="_blank" rel="noopener noreferrer" className="hover:text-charcoal">
                Make custom pages in LittleSpark
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-charcoal/5">
        <nav aria-label="Legal" className="mx-auto flex max-w-6xl gap-5 px-4 pt-6 text-sm sm:px-6">
          <Link href="/privacy" className="underline">Privacy Policy</Link>
          <Link href="/terms" className="underline">Terms &amp; Printable Use</Link>
        </nav>
        <p className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted sm:px-6">
          © {new Date().getFullYear()} Little Spark Studios. Paperbacks are sold on Amazon; digital editions use secure Stripe checkout when available.
        </p>
      </div>
    </footer>
  );
}
