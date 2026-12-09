import { NextResponse, type NextRequest } from "next/server";

// sadesworld.com (and www.) is the home of the Sade's World series: its front page shows
// /sades-world. Every other path works as on the store, so links from that page keep working.
const SADES_WORLD_HOSTS = new Set(["sadesworld.com", "www.sadesworld.com"]);

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") || "").split(":")[0].toLowerCase();
  if (!SADES_WORLD_HOSTS.has(host)) return NextResponse.next();
  if (host.startsWith("www.")) {
    const url = req.nextUrl.clone();
    url.host = "sadesworld.com";
    url.port = "";
    url.protocol = "https:";
    return NextResponse.redirect(url, 308);
  }
  if (req.nextUrl.pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/sades-world";
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

// Pages only: static files and API routes never need the redirect.
export const config = { matcher: ["/((?!_next/|api/|.*\\.[a-z0-9]+$).*)"] };
