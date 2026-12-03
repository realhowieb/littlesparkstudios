import SmartImage from "./SmartImage";
import Decorations from "./Decorations";
import { COVER } from "@/lib/site";

/** 3D-style book with a spine, page edges and floating decorations. */
export default function BookCover({ badge = true, decorated = true }: { badge?: boolean; decorated?: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-[22rem] px-6 py-8 sm:max-w-sm">
      {decorated && <Decorations />}
      <div className="relative [perspective:1400px]">
        <div className="relative transition-transform duration-500 [transform:rotateY(-14deg)_rotateX(3deg)] [transform-style:preserve-3d] hover:[transform:rotateY(-4deg)_rotateX(1deg)]">
          {/* page edges */}
          <div
            className="absolute inset-y-1.5 -right-2.5 w-3 rounded-r-sm bg-[repeating-linear-gradient(90deg,#fff_0_2px,#e9e3d6_2px_3px)] shadow-book"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-r-md rounded-l-sm shadow-book">
            <SmartImage
              src={COVER.src}
              fallback={COVER.fallback}
              alt={COVER.alt}
              width={850}
              height={1100}
              className="block aspect-[8.5/11] w-full bg-white object-cover"
              fetchPriority="high"
            />
            {/* spine shading */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-charcoal/25 via-white/20 to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
      {badge && (
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-mint px-4 py-1.5 font-display text-sm font-semibold text-charcoal shadow-soft ring-4 ring-cream">
          Now Available on Amazon
        </div>
      )}
    </div>
  );
}
