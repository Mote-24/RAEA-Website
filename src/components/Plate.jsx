"use client";

import { useState } from "react";

/* A photograph mounted on the sheet: hairline mount, caption underneath.
   If the file is missing or fails to decode, the mount falls back to a marked
   drafting blank rather than a broken-image icon. */
export default function Plate({
  src,
  alt,
  caption,
  className = "",
  ratio = "aspect-[4/3]",
  tone = "light",
}) {
  const [failed, setFailed] = useState(false);
  const dark = tone === "dark";
  const show = src && !failed;

  return (
    <figure
      className={`border ${dark ? "border-ink-700 bg-ink-800" : "border-ink-200 bg-paper"} p-2.5 ${className}`}
    >
      {show ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt || caption || ""}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`${ratio} w-full border ${dark ? "border-ink-700" : "border-ink-200"} object-cover`}
        />
      ) : (
        <div
          className={`sheet-grid flex ${ratio} items-end border ${dark ? "border-ink-700" : "border-ink-200"} p-3`}
        >
          <p className="notation text-ink-500">[INSERT photo]</p>
        </div>
      )}
      {caption && (
        <figcaption
          className={`notation-lc px-0.5 pt-2.5 ${dark ? "text-ink-300" : "text-ink-500"}`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
