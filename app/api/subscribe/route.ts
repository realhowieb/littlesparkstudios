import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { sendSamplerEmail } from "@/lib/email";
import { recordEvent } from "@/lib/events";
import { SAMPLER_PDF_URL } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SOURCE_RE = /^[a-z0-9-]{1,40}$/;

// Small in-memory limit: 8 sign-ups per IP every 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Please send the form again.", 400);
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const firstName = String(body.first_name ?? "").trim().replace(/\s+/g, " ").slice(0, 60);
  const source = String(body.source ?? "website").trim().toLowerCase();
  const isFreebie = !source.startsWith("notify-");

  // Bots fill the hidden "website" field; pretend it worked.
  if (String(body.website ?? "")) {
    return NextResponse.json({ ok: true, duplicate: false });
  }

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return fail("Please enter a valid email address.", 400);
  }
  if (!SOURCE_RE.test(source)) {
    return fail("Please refresh the page and try again.", 400);
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return fail("Too many tries. Please wait a few minutes and try again.", 429);
  }

  const supabase = getSupabase();
  if (!supabase) {
    console.error("subscribe: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY are not set");
    return fail("Sign-ups are taking a short break. Please try again soon.", 503);
  }

  const { error } = await supabase
    .from("subscribers")
    .insert({ email, first_name: firstName || null, source });

  let duplicate = false;
  if (error) {
    if (error.code === "23505") {
      duplicate = true; // already signed up from this form: still unlock the download
    } else {
      console.error("subscribe: insert failed", error.code, error.message);
      return fail("We couldn't save your sign-up. Please try again.", 500);
    }
  }

  if (!duplicate) recordEvent("signup");
  const emailStatus = isFreebie && SAMPLER_PDF_URL
    ? await sendSamplerEmail(email, firstName, SAMPLER_PDF_URL)
    : undefined;
  if (emailStatus) console.info(JSON.stringify({ metric: "littlespark_email", status: emailStatus }));

  return NextResponse.json({
    ok: true,
    emailStatus,
    duplicate,
    downloadUrl: isFreebie && SAMPLER_PDF_URL ? SAMPLER_PDF_URL : undefined,
  });
}

export function GET() {
  return fail("Use POST.", 405);
}
