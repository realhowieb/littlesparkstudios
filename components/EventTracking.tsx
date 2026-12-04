"use client";
import { useEffect } from "react";

/** Cookie-free, same-origin click counts. Never send visitor or form data. */
export default function EventTracking() {
  useEffect(() => {
    function click(e: MouseEvent) {
      const anchor = (e.target instanceof Element ? e.target : null)?.closest("a");
      if (!anchor) return;
      let url: URL;
      try { url = new URL(anchor.href); } catch { return; }
      const event = anchor.dataset.event === "sampler_download" ? "sampler_download"
        : /(^|\.)amazon\.com$/.test(url.hostname) ? "amazon_click" : null;
      if (!event || navigator.doNotTrack === "1" || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return;
      void fetch("/api/events", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ event }), keepalive: true }).catch(() => {});
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return null;
}
