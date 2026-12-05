"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Download, Loader2, PartyPopper, Bell } from "lucide-react";

type Props = {
  /** Saved with the subscriber so you know which form they used. */
  source: string;
  /** "freebie" unlocks the sampler PDF; "notify" just joins a waiting list. */
  variant?: "freebie" | "notify";
  /** For "notify": the book they want to hear about. */
  bookTitle?: string;
  /** Light text on dark backgrounds. */
  tone?: "light" | "dark";
};

type Result = { downloadUrl?: string; duplicate?: boolean; firstName?: string; emailStatus?: "sent" | "unavailable" | "failed" };

export default function FreebieSignupForm({ source, variant = "freebie", bookTitle, tone = "dark" }: Props) {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "").trim();
    const firstName = String(form.get("first_name") || "").trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          first_name: firstName,
          source,
          website: String(form.get("website") || ""), // honeypot
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setResult({ downloadUrl: data.downloadUrl, duplicate: data.duplicate, firstName, emailStatus: data.emailStatus });
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  const muted = tone === "light" ? "text-white/80" : "text-muted";

  if (status === "done") {
    const hi = result.firstName ? `, ${result.firstName}` : "";
    return (
      <div role="status" className="rounded-2xl bg-white p-5 text-charcoal ring-1 ring-charcoal/10 sm:p-6">
        <p className="flex items-center gap-2 font-display text-xl font-semibold">
          <PartyPopper className="h-6 w-6 text-coral" aria-hidden="true" />
          {variant === "notify"
            ? result.duplicate
              ? `You're already on the list${hi}!`
              : `You're on the list${hi}!`
            : result.duplicate
              ? `Welcome back${hi}!`
              : `Welcome to the Printable Club${hi}!`}
        </p>
        {variant === "notify" ? (
          <p className="mt-2 text-muted">
            We&apos;ll send one friendly email the moment {bookTitle ?? "the next book"} is ready.
          </p>
        ) : (
          <>
            <p className="mt-2 text-muted">
              Your 6-page Sade&apos;s World Collection Sampler is ready. Print it at 100% scale on US Letter paper.
            </p>
            <p className="mt-2 text-sm text-muted">
              {result.emailStatus === "sent" ? "A copy of the link has also been sent to your email. Check spam if needed." : "Your download is available here. Email delivery is unavailable right now."}
            </p>
            {result.downloadUrl ? (
              <a
                data-event="sampler_download"
                href={result.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-mint px-6 py-3 font-display text-lg font-semibold text-charcoal shadow-soft transition hover:-translate-y-0.5"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                Download the free PDF
              </a>
            ) : (
              <p className="mt-3 text-sm text-muted">The download is temporarily unavailable. Please try again later.</p>
            )}
          </>
        )}
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3" aria-describedby={`${id}-note`}>
      <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
        <div>
          <label htmlFor={`${id}-name`} className={`mb-1 block text-sm font-semibold ${muted}`}>
            First name <span className="font-normal">(optional)</span>
          </label>
          <input
            id={`${id}-name`}
            name="first_name"
            autoComplete="given-name"
            maxLength={60}
            className="h-12 w-full rounded-xl border border-charcoal/15 bg-white px-4 text-base text-charcoal outline-none transition focus:border-sky focus:ring-4 focus:ring-sky/20"
          />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={`mb-1 block text-sm font-semibold ${muted}`}>
            Email address
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            maxLength={254}
            aria-invalid={status === "error" || undefined}
            aria-describedby={status === "error" ? `${id}-error` : undefined}
            className="h-12 w-full rounded-xl border border-charcoal/15 bg-white px-4 text-base text-charcoal outline-none transition focus:border-sky focus:ring-4 focus:ring-sky/20"
          />
        </div>
      </div>

      {/* Honeypot: hidden from people, bots fill it in. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={sending}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-coral px-6 font-display text-lg font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-rose-500 disabled:translate-y-0 disabled:opacity-70 sm:w-auto"
      >
        {sending ? (
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        ) : variant === "notify" ? (
          <Bell className="h-5 w-5" aria-hidden="true" />
        ) : null}
        {sending ? "Sending…" : variant === "notify" ? "Notify me" : "Send my free pages"}
        {!sending && variant === "freebie" && <ArrowRight className="h-5 w-5" aria-hidden="true" />}
      </button>

      {status === "error" && (
        <p id={`${id}-error`} role="alert" className="text-sm font-semibold text-rose-600">
          {error}
        </p>
      )}
      <p id={`${id}-note`} className={`text-xs ${muted}`}>
        For parents, caregivers and educators. Enter an adult’s email address only.
        {variant === "freebie" ? " We use it to deliver your requested sampler, without signing you up for marketing." : " We use it for the book notification you request."}{" "}
        <Link href="/privacy" className="underline">Privacy Policy</Link> · <Link href="/terms" className="underline">Printable use</Link>
      </p>
    </form>
  );
}
