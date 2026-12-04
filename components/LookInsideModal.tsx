"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import SmartImage from "./SmartImage";
import { SAMPLE_PAGES, type PreviewImage } from "@/lib/site";

type Props = {
  pages?: PreviewImage[];
  heading?: string;
};

/**
 * "Look Inside" previewer: a row of page thumbnails that open a lightbox.
 * Keyboard: ←/→ to flip, Esc to close. Focus returns to the thumbnail.
 */
export default function LookInsideModal({ pages = SAMPLE_PAGES, heading = "Look inside" }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastOpened = useRef(0);

  const open = (i: number) => {
    lastOpened.current = i;
    setIndex(i);
  };

  const close = useCallback(() => setIndex(null), []);

  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + pages.length) % pages.length)),
    [pages.length],
  );

  // Open/close the native dialog (gives us focus trapping and Esc for free).
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (index !== null && !dlg.open) {
      dlg.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (index === null && dlg.open) {
      dlg.close();
    }
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const onDialogClose = () => {
    document.documentElement.style.overflow = "";
    setIndex(null);
    triggerRefs.current[lastOpened.current]?.focus();
  };

  const page = index === null ? null : pages[index];

  return (
    <div>
      <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold">
        <Search className="h-5 w-5 text-sky" aria-hidden="true" />
        {heading}
      </h3>
      <ul className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {pages.map((p, i) => (
          <li key={p.id}>
            <button
              ref={(el) => {
                triggerRefs.current[i] = el;
              }}
              type="button"
              onClick={() => open(i)}
              className="group block w-full text-left"
              aria-label={`Open preview: ${p.label}`}
            >
              <span className="block overflow-hidden rounded-xl bg-white shadow-soft ring-1 ring-charcoal/10 transition group-hover:-translate-y-1 group-hover:ring-sunflower group-focus-visible:ring-sunflower">
                <SmartImage
                  src={p.src}
                  fallback={p.fallback}
                  alt=""
                  loading="lazy"
                  width={170}
                  height={220}
                  className="block aspect-[8.5/11] w-full object-cover"
                />
              </span>
              <span className="mt-1.5 block text-center text-xs font-semibold text-muted sm:text-sm">
                {p.label}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={onDialogClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        aria-label={page ? `${page.label} preview` : "Page preview"}
        className="m-auto h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-charcoal/80 backdrop:backdrop-blur-sm"
      >
        {page && index !== null && (
          <div
            className="flex h-full flex-col items-center justify-center gap-3 p-4 sm:p-8"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div className="flex w-full max-w-xl items-center justify-between text-white">
              <p className="font-display text-lg font-semibold">
                {page.label}{" "}
                <span className="text-sm font-normal text-white/70">
                  {index + 1} of {pages.length}
                </span>
              </p>
              <button
                type="button"
                onClick={close}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                aria-label="Close preview"
                autoFocus
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="relative flex min-h-0 w-full max-w-xl flex-1 items-center justify-center">
              <SmartImage
                key={page.id}
                src={page.src}
                fallback={page.fallback}
                alt={page.alt}
                className="max-h-full w-auto max-w-full rounded-lg bg-white object-contain shadow-2xl"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-charcoal shadow hover:bg-sunflower"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <div className="flex gap-1.5" aria-hidden="true">
                {pages.map((p, i) => (
                  <span
                    key={p.id}
                    className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-sunflower" : "w-2 bg-white/40"}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => step(1)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-charcoal shadow hover:bg-sunflower"
                aria-label="Next page"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
