"use client";

import NextImage, { type ImageProps } from "next/image";
import { forwardRef, useState } from "react";

/**
 * Drop-in replacement for next/image.
 *
 * Images go through the Vercel image optimizer (/_next/image) as usual. If that
 * request fails — e.g. the optimization quota is exhausted and Vercel answers
 * 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED — the image re-renders once with
 * `unoptimized`, so the browser loads the original file directly instead of
 * showing a blank box.
 */
const SmartImage = forwardRef<HTMLImageElement, ImageProps>(function SmartImage(
  { unoptimized, onError, ...props },
  ref,
) {
  const [fallback, setFallback] = useState(false);

  return (
    <NextImage
      ref={ref}
      {...props}
      unoptimized={unoptimized || fallback}
      onError={(event) => {
        if (!unoptimized && !fallback) {
          setFallback(true);
          return;
        }
        onError?.(event);
      }}
    />
  );
});

export default SmartImage;
