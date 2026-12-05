import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/lib/site";
export const metadata: Metadata = { title: "Terms & Printable Use", alternates: { canonical: "/terms" } };
export default function TermsPage() {
  return <article className="mx-auto max-w-3xl space-y-6 px-5 py-14 leading-relaxed text-muted">
    <h1 className="text-4xl font-semibold text-charcoal">Terms &amp; Printable Use</h1>
    <p>Effective December 3, 2026. These terms describe use of the Little Spark Studios book store and its printable downloads.</p>
    <h2 className="text-2xl text-charcoal">Free printable permission</h2>
    <p>You may download and print the free sampler for your household, classroom, daycare or other noncommercial educational activity, including multiple copies for the children in your care. You may display a child’s finished artwork with appropriate permission.</p>
    <p>Please share the store’s download page instead of reposting the original PDF. Do not resell the supplied files, upload them to a public download collection, remove branding, or use the supplied illustrations on commercial products without written permission. This permission also applies to purchased digital books. Separate Studio app outputs may have different terms.</p>
    <h2 className="text-2xl text-charcoal">Printing and adult supervision</h2>
    <p>Print at Actual Size or 100% on US Letter paper. Colors, sizing and output can vary by printer. Use a protective sheet behind coloring pages when using markers. Adults should supervise age-appropriate art materials and printing activities. The activities support play and practice and do not promise a particular learning outcome.</p>
    <h2 className="text-2xl text-charcoal">Requests and purchases</h2>
    <p>Use an adult’s email address when requesting downloads or book notifications. Do not submit someone else’s address without permission or use the forms for automated abuse. The sampler is free and does not create a paid subscription. Paperback purchases, delivery and returns are handled by Amazon under its policies. Digital editions are one-time purchases processed through Stripe. They are downloadable files, not physical books or subscriptions. Downloads are available after confirmed payment and sent to the checkout email. Private download links last seven days; contact us for replacement links, duplicate-charge issues, defective files or refund requests. We do not receive or store full card numbers.</p>
    <h2 className="text-2xl text-charcoal">Availability and questions</h2>
    <p>We may update content, correct mistakes or temporarily pause downloads for maintenance. Contact <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> for help, permission requests or questions. Nothing here limits rights that cannot be limited under applicable law.</p>
  </article>;
}
