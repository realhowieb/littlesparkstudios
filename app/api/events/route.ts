import { NextResponse } from "next/server";
import { recordEvent, validClientEvent } from "@/lib/events";

export const runtime = "nodejs";
const hits = new Map<string, { count: number; until: number }>();
export async function POST(req: Request) {
  if (req.headers.get("origin") !== new URL(process.env.NEXT_PUBLIC_SITE_URL || req.url).origin) return new NextResponse(null, { status: 403 });
  if (Number(req.headers.get("content-length") || 0) > 256) return new NextResponse(null, { status: 413 });
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0];
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const hit = hits.get(ip);
  if (hit && hit.until > now && hit.count >= 60) return new NextResponse(null, { status: 429 });
  hits.set(ip, { count: hit && hit.until > now ? hit.count + 1 : 1, until: hit && hit.until > now ? hit.until : now + 60000 });
  try {
    const raw = await req.text();
    if (raw.length > 256) return new NextResponse(null, { status: 413 });
    const body = JSON.parse(raw);
    if (!validClientEvent(body?.event)) return new NextResponse(null, { status: 400 });
    recordEvent(body.event);
    return new NextResponse(null, { status: 204 });
  } catch { return new NextResponse(null, { status: 400 }); }
}
