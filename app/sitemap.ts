import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/books", "/books/sades-world-123", "/books/sades-world-colors", "/books/sades-world-abc", "/sades-world", "/freebies", "/studio", "/music", "/about", "/privacy", "/terms"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path.startsWith("/books") ? 0.9 : 0.6,
  }));
}
