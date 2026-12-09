# Little Spark Studios

Storefront and content hub for **Little Spark Studios** and the **Sade's World** book series.
Live at https://littlespark.hsfinest.com. The LittleSpark app is at https://studio.littlespark.hsfinest.com.

Built with Next.js (App Router, TypeScript), Tailwind CSS 4, Supabase and lucide-react, and deployed on Render.

## Pages

| Route | What's there |
| --- | --- |
| `/` | Hero, featured book with "Look Inside", the series shelf, the free sampler sign-up, the LittleSpark banner, and the creators |
| `/books/sades-world-abc` | Book page with OpenGraph tags, `Book` + `FAQPage` JSON-LD, and an FAQ |
| `/freebies` | Free 5-page Sade's World 123 sampler pack sign-up |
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
   - `printables/sades-world-123-sampler.pdf`: the free 5-page pack, the first five pages of the Sade's World 123 printable (title page, how-to-count guide, numbers 1–3). Uploaded.
   - `book-previews/cover.png`, `page-a.png`, `page-b.png`, `page-c.png`: 850 × 1100 px for page previews, US Letter shape.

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


## Printable pack, requested email, and activity counts

The free PDF has **five pages** from Sade's World 123: the title page, the "Let's count with Sade" guide,
and numbers 1, 2 and 3. The freebies page previews numbers 1–3 from `public/books/`. The full printable
and the KDP files are not on the site.

Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in the Render service environment.
Use an existing Resend key and sender from a verified domain. Never add secrets
to Git or any `NEXT_PUBLIC_` variable. The welcome email only delivers the
requested pack; it does not advertise products or enroll the requester in a
marketing list. Notify Me requests are saved for the requested book notice.
Review separate consent and unsubscribe requirements before sending marketing.

`emailStatus` is `sent` only when Resend accepts a send with a message ID; this
is not proof of inbox delivery. Missing configuration, provider errors, and
timeouts leave the on-page PDF available. Repeat requests use a hashed daily
idempotency key to reduce duplicate sends.

Privacy and printable-use pages are at `/privacy` and `/terms`. Keep the stated
contact address and actual service-provider behavior current.

### Read the counts

In Render → littlesparkstudios → Logs, filter for `"metric":"littlespark"`.
Each JSON line has one event: `signup` (new subscriber/form combination),
`sampler_download` (download-button click), or `amazon_click` (Amazon-link click).
Count matching lines over the same time window. `littlespark_email` records only
the email status, never an address or name. These are operational log counts,
not a permanent analytics dashboard. Retention depends on the Render plan.
Clicks do not prove downloads completed or books were purchased.

Browser events are cookie-free, contain no user identifier and respect Do Not
Track and Global Privacy Control. The endpoint accepts only the two click-event
names, checks same-origin requests and rate-limits in memory. Counts are
best-effort and can include repeat clicks, bots, or be missed by blocked requests.

Validation: `npm run typecheck`, `npm run build`, and
`node --experimental-strip-types --test test/email.test.mjs` (Node 22.18+).

## Three-book collection update

`/books` lists the collection; `/books/sades-world-123` and `/books/sades-world-colors` provide real covers, page previews and requested-release notifications. The 123 paperback is in review; Colors is coming soon. Digital editions are prepared at $4.99 each and $9.99 for the three-book bundle, with no checkout or full-book public downloads enabled.

The current free offer is the **six-page Collection Sampler**: welcome, ABC letter A, number 3, Green, rectangle tracing/matching, and a Color & Kindness certificate. Its PDF ships in `public/printables/sades-world-three-book-sampler.pdf`, so deployment includes the actual download. Real previews ship in `public/books`. The earlier Supabase sampler PDFs remain available to existing recipients.

`SAMPLER_PDF_URL` now uses `NEXT_PUBLIC_SITE_URL` plus the collection path. The legacy `NEXT_PUBLIC_SAMPLER_PDF_URL` override no longer selects this new pack. Resend remains a one-time requested delivery; idempotency includes the download URL to allow a revised pack on the same day. `sent` means provider acceptance, not confirmed inbox delivery.


## Digital checkout

Stripe-hosted one-time checkout and private Supabase download delivery are implemented behind `DIGITAL_CHECKOUT_ENABLED`. Follow [the checkout runbook](docs/digital-checkout.md) for secrets, private uploads, webhook registration and sandbox validation. The store continues showing launch notifications until every required server setting is present and checkout is explicitly enabled. Full paid books must never be committed to this repository.

## sadesworld.com

`/sades-world` is the home page of the Sade's World series. `middleware.ts` serves it at the front
page of `sadesworld.com` (and sends `www.sadesworld.com` there); every other path works as on the store.
To connect the domain once it's registered:

1. Render → the `littlesparkstudios` service → Settings → Custom Domains: add `sadesworld.com` and `www.sadesworld.com`.
2. At the registrar, add the DNS records Render shows (normally an `A` record for `@` to `216.24.57.1`,
   and a `CNAME` for `www` to `littlesparkstudios.onrender.com`).
3. Render issues the HTTPS certificate once DNS resolves.
