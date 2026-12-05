"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, X } from "lucide-react";
import FreebieSignupForm from "./FreebieSignupForm";

/** "Notify Me" button that opens a small sign-up dialog for an upcoming book. */
export default function NotifyMeButton({ bookTitle, source }: { bookTitle: string; source: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-charcoal/15 bg-white px-5 py-2.5 font-display font-semibold transition hover:border-sky hover:text-sky-700"
      >
        <Bell className="h-4 w-4" aria-hidden="true" />
        Notify Me
      </button>
      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        aria-label={`Get notified about ${bookTitle}`}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-cream p-0 shadow-2xl backdrop:bg-charcoal/60 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div className="p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">Coming soon</p>
                <h2 className="mt-1 font-display text-2xl font-semibold">{bookTitle}</h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="-mr-2 -mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-ivory"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mb-5 mt-2 text-muted">Get one email when this edition is available.</p>
            <FreebieSignupForm variant="notify" source={source} bookTitle={bookTitle} />
          </div>
        )}
      </dialog>
    </>
  );
}
