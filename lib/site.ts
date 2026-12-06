// One place for links, book facts and image locations used across the site.

const trimSlash = (s: string) => s.replace(/\/+$/, "");

export const SUPABASE_URL = trimSlash(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "");

export const AMAZON_URL =
  process.env.NEXT_PUBLIC_AMAZON_BOOK_URL || "https://www.amazon.com/dp/B0HTGX44VX";

export const LITTLESPARK_URL =
  process.env.NEXT_PUBLIC_LITTLESPARK_URL || "https://littlespark.onrender.com";

export const SITE_URL = trimSlash(process.env.NEXT_PUBLIC_SITE_URL || "https://littlespark.hsfinest.com");

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "BookHSF@hsfinest.com";

export const SITE_NAME = "Little Spark Studios";

/** A public file in a Supabase Storage bucket, or "" when Supabase isn't set up. */
export function storageUrl(bucket: string, path: string) {
  return SUPABASE_URL ? `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}` : "";
}

export const SAMPLER_PDF_PATH = "/printables/sades-world-three-book-sampler.pdf";
// Ship the sampler with the site so every deployment includes the actual file.
// The legacy 123-only URL override intentionally does not select this collection pack.
export const SAMPLER_PDF_URL = `${SITE_URL}${SAMPLER_PDF_PATH}`;
export const SAMPLER = {
  book: "Sade's World Collection", pages: 6,
  contents: "a welcome guide, letter A, number 3, a green coloring activity, shape tracing and a certificate",
};
const localSample = (id: string, label: string, alt: string): PreviewImage => ({
  id, label, alt, src: `/books/${id}.png`, fallback: `/books/${id}.png`,
});
export const SAMPLER_PAGES: PreviewImage[] = [
  localSample("abc-a", "ABC: Letter A", "Letter A with an apple to color"),
  localSample("sades-world-123-page-3", "123: Number 3", "Count and trace three with dinosaurs"),
  localSample("colors-green", "Colors: Green", "Sade waters a seedling beside a frog"),
  localSample("colors-shape", "Shapes: Rectangle", "Trace and match rectangles"),
];

export const COVER_123 = {
  src: "/books/sades-world-123-cover-v4.png",
  alt: "Cover of Sade's World 123: Numbers & Counting, with Sade, a bunny and 1-2-3 blocks",
};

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
  src: id === "cover" ? "/books/sades-world-abc-cover.png" : `/books/abc-${id.slice(-1)}.png`,
  fallback: id === "cover" ? "/books/sades-world-abc-cover.png" : `/books/abc-${id.slice(-1)}.png`,
});

export const COVER = preview(
  "cover",
  "Cover",
  "Cover of Sade's World ABC, a coloring and early-learning book",
);

export const SAMPLE_PAGES: PreviewImage[] = [
  preview("page-a", "Letter A", "Sample page: a big letter A with an apple to color"),
  preview("page-b", "Letter B", "Sample page: Sade with a friendly bunny to color"),
  preview("page-c", "Letter C", "Sample page: Sade beside a giant cupcake to color"),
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
  { href: "/books", label: "Books" },
  { href: "/freebies", label: "Free Printables" },
  { href: "/studio", label: "LittleSpark Studio" },
  { href: "/music", label: "Music Playground" },
  { href: "/about", label: "About" },
];
