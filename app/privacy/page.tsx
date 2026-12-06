import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/lib/site";
export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };
export default function PrivacyPage() {
  return <article className="mx-auto max-w-3xl space-y-6 px-5 py-14 leading-relaxed text-muted">
    <h1 className="text-4xl font-semibold text-charcoal">Privacy Policy</h1>
    <p>Effective December 3, 2026. This notice covers the Little Spark Studios book store at littlespark.hsfinest.com.</p>
    <h2 className="text-2xl text-charcoal">Information you share</h2>
    <p>Our forms collect an adult’s email address, optional first name, the form used and submission time. We use this information to deliver the printable pack or book notification you specifically request. Requesting a sampler does not enroll you in marketing emails. We do not ask for a child’s name, age, photo or email address on this store.</p>
    <h2 className="text-2xl text-charcoal">Service providers and activity counts</h2>
    <p>Render hosts this site, Supabase stores sign-ups and printable files, and Resend processes the recipient address and delivery content when sending requested emails. These providers process information to operate the service. The store records aggregate sign-up, PDF-download-click and Amazon-click events, without attaching an email address, name, cookie or persistent visitor ID. We do not install analytics cookies. Browser click tracking respects Do Not Track and Global Privacy Control signals.</p>
    <p>Hosting and security systems may process IP addresses, request metadata and error logs. Temporary in-memory rate limits use an IP address to reduce abuse. Event counts represent clicks, not verified completed downloads or purchases.</p>
    <h2 className="text-2xl text-charcoal">Music Playground and your device</h2>
    <p>The Music Playground plays synthesized instrument sounds without using your microphone. If you choose Keep on my shelf, song names, note timings and instrument choices are saved in this browser’s local storage on this device. We do not upload those songs or names to our servers. You can rename or remove shelf items, or clear the site’s browser data. Private browsing and clearing browser data may remove saved songs; downloading a WAV gives you a separate copy. Songs do not automatically sync across browsers or devices.</p>
    <h2 className="text-2xl text-charcoal">Retention and your choices</h2>
    <p>We retain sign-up records to provide the requested service and manage repeat requests, until you request deletion or the records are no longer needed. Operational logs follow the hosting provider’s retention settings. To request access, correction, deletion or no further messages, email <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We may ask you to verify control of the address before acting.</p>
    <h2 className="text-2xl text-charcoal">Children, purchases and other sites</h2>
    <p>This store’s forms are for adults, including parents, caregivers and educators. Please do not submit personal information about children. If a child has submitted information, contact us so we can remove it. Paperback purchases take place on Amazon. Digital payments are processed by Stripe, which handles card details and payment records. The store uses the checkout email, purchased item, payment status and order identifier to verify payment and deliver private download links through Resend. Purchase emails are transactional and do not enroll customers in marketing. We do not receive or store full card numbers. The separate LittleSpark Studio app and external websites have their own data practices. We do not sell the store’s subscriber list.</p>
    <h2 className="text-2xl text-charcoal">Updates and contact</h2>
    <p>We will post changes to this notice here. Contact Little Spark Studios at <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with privacy questions.</p>
  </article>;
}
