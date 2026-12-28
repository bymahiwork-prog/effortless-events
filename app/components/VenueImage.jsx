"use client";

import { useState } from "react";
import Image from "next/image";

/*
 * Venue photos are uploaded to the admin panel as full camera files
 * (up to 8256x5504). This component serves a small AVIF/WebP copy sized
 * for the screen instead of the original.
 *
 * If the resized copy cannot be made, it falls back to the original
 * photo, then to `fallbackSrc` (or hides itself when there is none).
 *
 * The parent element must be positioned (relative) and have a height.
 */

const ADMIN_ORIGIN = "https://admin.effortlessevents.in/";

export default function VenueImage({
  src,
  alt,
  sizes,
  className = "",
  fallbackSrc = null,
  eager = false,
}) {
  // Errors are stored against the src they belong to, so a new src starts clean.
  const [failure, setFailure] = useState({ src: null, count: 0 });
  const failures = failure.src === src ? failure.count : 0;

  const canResize = String(src || "").startsWith(ADMIN_ORIGIN);
  const attempts = [
    ...(canResize ? [{ src, resize: true }] : []),
    ...(src ? [{ src, resize: false }] : []),
    ...(fallbackSrc ? [{ src: fallbackSrc, resize: false }] : []),
  ];
  const current = attempts[failures];

  if (!current) return null;

  return (
    <Image
      key={`${current.src}-${current.resize}`}
      src={current.src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      unoptimized={!current.resize}
      loading={eager ? "eager" : "lazy"}
      onError={() => setFailure({ src, count: failures + 1 })}
    />
  );
}
