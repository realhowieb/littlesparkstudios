import type { Metadata, Viewport } from "next";
import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import EventTracking from "@/components/EventTracking";
import Footer from "@/components/Footer";
import MobileBuyBar from "@/components/MobileBuyBar";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const description =
  "Little Spark Studios makes joyful coloring and early-learning books for little learners, starting with Sade's World ABC. Free printables, custom coloring pages and bedtime stories.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Big Imaginations Start with a Single Spark`,
    template: `%s | ${SITE_NAME}`,
  },
  description,
  applicationName: SITE_NAME,
  keywords: [
    "Sade's World ABC",
    "alphabet coloring book",
    "toddler coloring book",
    "preschool learning",
    "kids printables",
    "Little Spark Studios",
  ],
  authors: [{ name: "Howard Brown" }, { name: "Sade C. Niweigha-Brown" }],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: SITE_NAME, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${jakarta.variable}`}>
      <body className="min-h-dvh bg-cream text-charcoal">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <EventTracking />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBuyBar />
      </body>
    </html>
  );
}
