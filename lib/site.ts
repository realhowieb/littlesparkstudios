// One place for links, book facts and image locations used across the site.

const trimSlash = (s: string) => s.replace(/\/+$/, "");

export const SUPABASE_URL = trimSlash(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "");

export const AMAZON_URL =
  process.env.NEXT_PUBLIC_AMAZON_BOOK_URL || "https://www.amazon.com/dp/B0HTGX44VX";

export const LITTLESPARK_URL =
  process.env.NEXT_PUBLIC_LITTLESPARK_URL || "https://littlespark.onrender.com";

export const SITE_URL = trimSlash(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";

export const SITE_NAME = "Little Spark Studios";

/** A public file in a Supabase Storage bucket, or "" when Supabase isn't set up. */
export function storageUrl(bucket: string, path: string) {
  return SUPABASE_URL ? `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}` : "";
}

export const SAMPLER_PDF_URL =
  process.env.NEXT_PUBLIC_SAMPLER_PDF_URL ||
  storageUrl("printables", "sades-world-abc-sampler.pdf");

export type PreviewImage = {
  id: string;
  label: string;
  alt: string;
  /** High-res PNG in the "book-previews" bucket. */
  src: string;
  /** Local drawing shown until the PNG is uploaded. */
  fallback: string;
};

const preview = (id: string, label: string, alt: string): PreviewImage => ({
  id,
  label,
  alt,
  src: storageUrl("book-previews", `${id}.png`),
  fallback: `/previews/${id}.svg`,
});

export const COVER = preview(
  "cover",
  "Cover",
  "Cover of Sade's World ABC, a coloring and early-learning book",
);

export const SAMPLE_PAGES: PreviewImage[] = [
  preview("page-a", "Letter A", "Sample page: a big letter A with an apple to color"),
  preview("page-b", "Letter B", "Sample page: a big letter B with a butterfly to color"),
  preview("page-c", "Letter C", "Sample page: a big letter C with a cat to color"),
  preview("tracing", "Tracing", "Sample tracing sheet with dotted letters on handwriting lines"),
];

export const BOOK = {
  slug: "sades-world-abc",
  title: "Sade's World ABC",
  subtitle: "A Coloring & Early-Learning Adventure",
  asin: "B0HTGX44VX",
  authors: ["Howard Brown", "Sade C. Niweigha-Brown"],
  ages: "2–6",
  format: '8.5" x 11" paperback',
  short:
    "A joyful, confidence-building coloring and early-learning adventure created to help little learners master their letters through art and play.",
};

export const NAV = [
  { href: "/books/sades-world-abc", label: "Books" },
  { href: "/freebies", label: "Free Printables" },
  { href: "/studio", label: "LittleSpark Studio" },
  { href: "/about", label: "About" },
];
