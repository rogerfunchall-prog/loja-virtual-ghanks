"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/lib/types";

/** Galeria com thumbnails. A imagem principal recebe `priority` (é o LCP). */
export function ProductGallery({
  images,
  productName,
}: {
  images: ProductImage[];
  productName: string;
}) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  return (
    <div className="flex flex-col gap-4 sm:flex-row-reverse sm:gap-5">
      <div className="relative aspect-3/4 flex-1 overflow-hidden bg-cream-100">
        <Image
          src={current.url}
          alt={current.alt}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          priority
          className="object-cover"
        />
      </div>

      {images.length > 1 ? (
        <ul
          aria-label={`Fotos de ${productName}`}
          className="no-scrollbar flex gap-3 overflow-x-auto sm:w-20 sm:flex-col sm:overflow-visible"
        >
          {images.map((image, index) => (
            <li key={image.url + index} className="shrink-0">
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-current={index === active}
                aria-label={`Ver foto ${index + 1} de ${productName}`}
                className={`relative block aspect-3/4 w-16 overflow-hidden border transition-colors sm:w-full ${
                  index === active
                    ? "border-ink-900"
                    : "border-transparent hover:border-line"
                }`}
              >
                <Image
                  src={image.url}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="80px"
                  loading="lazy"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
