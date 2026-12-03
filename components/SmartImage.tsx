"use client";

import { useEffect, useRef, useState } from "react";

type Props = React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  fallback: string;
};

/** Shows the uploaded image, or the local placeholder if it isn't uploaded yet. */
export default function SmartImage({ src, fallback, alt = "", ...rest }: Props) {
  const [failed, setFailed] = useState(!src);
  const ref = useRef<HTMLImageElement>(null);

  // The image may fail before React attaches onError (during hydration), so check once on mount.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...rest}
      ref={ref}
      alt={alt}
      src={failed ? fallback : src}
      onError={() => setFailed(true)}
    />
  );
}
