# Little Spark Studios

Storefront and content hub for **Little Spark Studios** and the **Sade's World** book series.
Live at https://littlespark.hsfinest.com. The LittleSpark app is at https://studio.littlespark.hsfinest.com.

Built with Next.js (App Router, TypeScript), Tailwind CSS 4, Supabase and lucide-react, and deployed on Render.

## Pages

| Route | What's there |
| --- | --- |
| `/` | Hero, featured book with "Look Inside", the series shelf, the free sampler sign-up, the LittleSpark banner, and the creators |
| `/books/sades-world-abc` | Book page with OpenGraph tags, `Book` + `FAQPage` JSON-LD, and an FAQ |
| `/freebies` | Free 3-page sampler pack sign-up |
| `/studio` | Bridge to the LittleSpark app |
| `/about` | About Howard Brown and Sade C. Niweigha-Brown |
| `POST /api/subscribe` | Validates the form and saves the sign-up to Supabase `subscribers` |

## Project layout

```
app/
  layout.tsx                    fonts (Fredoka, Plus Jakarta Sans), SEO, header, footer, phone buy bar
  page.tsx                      home page
  books/sades-world-abc/page.tsx
  freebies/ studio/ about/      standalone pages
  api/subscribe/route.ts        validation + Supabase insert
  sitemap.ts robots.ts icon.svg not-found.tsx globals.css
components/
  LookInsideModal.tsx           page thumbnails + lightbox (←/→, Esc)
  FreebieSignupForm.tsx         email capture, unlocks the PDF (also used for "Notify Me")
  NotifyMeButton.tsx SeriesShelf.tsx BookCover.tsx BookSpecs.tsx StudioBanner.tsx
  AboutCreators.tsx FaqAccordion.tsx FreebiesBlock.tsx Header.tsx Footer.tsx MobileBuyBar.tsx ...
lib/
  site.ts                       links, book facts, image/PDF locations (edit here)
  supabase.ts                   server Supabase client
public/previews/                placeholder pages shown until real PNGs are uploaded
supabase/schema.sql             subscribers table, RLS, storage buckets
render.yaml                     Render web service
```

## Set up Supabase

1. In the Supabase SQL Editor, run `supabase/schema.sql`. It creates:
   - the `subscribers` table, unique per email and form;
   - row level security that lets the public key **insert only**, never read;
   - two public buckets, `printables` and `book-previews`.
2. Upload these files:
   - `printables/sades-world-abc-sampler.pdf`: the 3-page pack (Letters A–C and the Junior Artist Certificate).
   - `book-previews/cover.png`, `page-a.png`, `page-b.png`, `page-c.png`, `tracing.png`: about 1700 × 2200 px, US Letter shape.

   The site shows its built-in placeholders until each image is uploaded.
3. View sign-ups in Table Editor → `subscribers`. The `source` column says which form was used:
   - `home-freebies` or `freebies-page`: the free sampler.
   - `notify-…`: a Notify Me list.

## Environment variables

Copy `.env.example` to `.env.local` for local work, and set the same values on Render.

| Name | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | yes | Supabase → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | yes | The anon (public) key. Never use the service-role key here. |
| `NEXT_PUBLIC_AMAZON_BOOK_URL` | yes | Defaults to https://www.amazon.com/dp/B0HTGX44VX |
| `NEXT_PUBLIC_LITTLESPARK_URL` | yes | The LittleSpark app address |
| `NEXT_PUBLIC_SITE_URL` | recommended | This site's public address, for canonical links, the sitemap and social previews |
| `NEXT_PUBLIC_CONTACT_EMAIL` | optional | Shown in the classroom/bulk-order FAQ |
| `NEXT_PUBLIC_SAMPLER_PDF_URL` | optional | Use a PDF stored somewhere other than the `printables` bucket |

`NEXT_PUBLIC_` values are built into the site, so redeploy after changing them.

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Render

New → Blueprint → choose this repo. Render reads `render.yaml` and asks for the Supabase values and contact email. Pushes to `main` deploy automatically.

Domains: add `littlespark.hsfinest.com` to this service, and in DNS for hsfinest.com add a CNAME `littlespark` pointing to this service's `onrender.com` address. The LittleSpark app uses `studio.littlespark.hsfinest.com` (CNAME `studio.littlespark` → `littlespark.onrender.com`).

## Before launch, check

- The about-page story (`components/AboutCreators.tsx`) and the FAQ answers (`app/books/sades-world-abc/page.tsx`) are starter copy. Make them match the real book and your story.
- The sign-up shows a welcome message and download button right away. Sending a welcome email needs an email service (for example, Supabase Auth emails or Resend), which isn't wired up yet.
