import { createHash } from "node:crypto";

export type EmailStatus = "sent" | "unavailable" | "failed";
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function samplerEmail(name: string, downloadUrl: string) {
  const greeting = name ? `Hi ${name},` : "Hello,";
  const text = `${greeting}\n\nYour requested Sade's World Collection sampler is ready: six pages with a welcome guide, letter A, number 3, a green coloring activity, shape tracing and a certificate.\n\nDownload your PDF: ${downloadUrl}\n\nPrint at 100% on US Letter paper.\n\nLittle Spark Studios\nYou received this one-time delivery because you requested the free sampler. This request does not enroll you in marketing emails.`;
  return { subject: "Your Sade's World Collection printable pack", text, html: `<p>${escape(greeting)}</p><p>Your requested Sade's World Collection sampler is ready: six pages with a welcome guide, letter A, number 3, a green coloring activity, shape tracing and a certificate.</p><p><a href="${escape(downloadUrl)}">Download your free printable pack</a></p><p>Print at 100% on US Letter paper.</p><p>Little Spark Studios</p><p><small>You received this one-time delivery because you requested the free sampler. This request does not enroll you in marketing emails.</small></p>` };
}

export async function sendSamplerEmail(email: string, name: string, url: string, fetcher: typeof fetch = fetch): Promise<EmailStatus> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!key || !from || !url) return "unavailable";
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return "failed";
    const day = new Date().toISOString().slice(0, 10);
    const id = createHash("sha256").update(`${email.toLowerCase()}|${day}|${url}`).digest("hex");
    const response = await fetcher("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `sampler-${id}` },
      body: JSON.stringify({ from, to: [email], ...samplerEmail(name, url) }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return "failed";
    const result = await response.json();
    return typeof result.id === "string" && result.id.length > 0 ? "sent" : "failed";
  } catch { return "failed"; }
}
