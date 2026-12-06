"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import AmazonButton from "./AmazonButton";
import { usePathname } from "next/navigation";

const KEY = "lss:buybar-dismissed";

/** Phone-only bar pinned to the bottom of the screen. Can be closed for the visit. */
export default function MobileBuyBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(KEY) === "1";
    } catch {}
    setShow(!dismissed);
  }, []);

  if (!show || pathname.startsWith("/music")) return null;

  const close = () => {
    setShow(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-cream/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_-12px_rgb(30_41_59/0.25)] backdrop-blur md:hidden">
      <div className="flex items-center gap-2">
        <AmazonButton className="flex-1 text-[15px]">Get Sade&apos;s World ABC on Amazon</AmazonButton>
        <button
          type="button"
          onClick={close}
          aria-label="Hide this bar"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted hover:bg-ivory"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
