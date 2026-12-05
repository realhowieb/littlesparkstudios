# Little Spark digital checkout

Products: ABC, Numbers and Colors PDFs at USD 4.99 each; three-book ZIP at USD 9.99. Prices and file paths are server allowlisted. No subscription, shipping, coupon or client-supplied price. Checkout uses the existing HS Finest account; other account webhooks are ignored unless metadata.store is littlespark.

## Server environment on Render

- STRIPE_SECRET_KEY: HS Finest Stripe secret key (test first, live only after validation).
- STRIPE_WEBHOOK_SECRET: signature secret for this store's webhook destination.
- DOWNLOAD_SIGNING_SECRET: random server-only secret of at least 32 bytes.
- SUPABASE_SERVICE_ROLE_KEY: server-only key for project ykjuwzuzrjhletateheu.
- NEXT_PUBLIC_SUPABASE_URL: existing project URL.
- RESEND_API_KEY / RESEND_FROM_EMAIL: existing Resend configuration, hello@hsfinest.com.
- DIGITAL_CHECKOUT_ENABLED: false until test checkout, webhook email, private download and cancellation are verified; true opens purchases. Redeploy after configuration changes (the offer is prerendered).

Never put secrets in public-prefixed variables, chat, source control or screenshots.

## Private files

Create PRIVATE bucket `paid-printables`. Do not enable public read or anonymous RLS access. Upload these exact filenames:

- Sades_World_ABC_Digital_Edition.pdf
- Sades_World_123_Digital_Edition.pdf
- Sades_World_Colors_Digital_Edition.pdf
- Sades_World_Three_Book_Digital_Bundle.zip

Source artifacts are in output/sades-world-digital-bundle/Books and output at the workspace root outside this repository. Never commit full paid files to this public repository.

## Stripe webhook

Create a snapshot-event destination for your account at:
`https://littlespark.hsfinest.com/api/webhooks/stripe`

Select `checkout.session.completed` and `checkout.session.async_payment_succeeded`. Save its signing secret in Render. The endpoint verifies the signature over the raw body, re-fetches the paid session and line items, and sends an idempotent transactional download email through Resend. Failures return 500 for Stripe retries.

## Acceptance checks

Use Stripe test credentials and a matching test webhook before switching to live. Complete sandbox card checkout for each SKU, verify the displayed amount, download file and email. Cancel returns to the catalog. Altering product/amount/session/token must not unlock files. Unpaid, wrong-store, refunded and disputed orders must not download. A public Storage URL must fail; valid links redirect to a 60-second signed Storage URL. Seven-day email links can be replaced by support after order verification. Use Stripe dashboard to resend a failed webhook. Do not enter real card details or execute a real charge as an automated test.

Downloads recheck the Stripe payment and current refund/dispute status on each request. The success page also verifies payment and offers immediate access, independent of email delays. Session IDs and signed links grant access; do not log or share them. No customer payment data or email is added to marketing signup tables.

In-memory checkout rate limiting is a best-effort single-instance abuse control. Use an external limiter before scaling beyond one instance.

`DIGITAL_CHECKOUT_ENABLED=preview` permits checkout-session creation for review but keeps purchase buttons hidden. Session creation verifies the selected private file is accessible before allowing payment. Preview is not an access-control boundary: all payments still use Stripe and all downloads still require confirmed payment. Switch to `true` only after the merchant completes delivery verification.
