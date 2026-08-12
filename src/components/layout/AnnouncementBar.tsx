"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/lib/site";

/**
 * Barra de anúncio acima do header. Alterna as mensagens por conta própria e
 * respeita `prefers-reduced-motion` (nesse caso mostra apenas a primeira).
 */
const messages = [
  `Frete grátis acima de ${formatPrice(siteConfig.commerce.freeShippingThreshold)}`,
  `Até ${siteConfig.commerce.maxInstallments}x sem juros no cartão`,
  `Use o cupom ${siteConfig.commerce.welcomeCoupon} na primeira compra`,
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % messages.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="bg-ink-900 text-white">
      <p
        aria-live="polite"
        className="mx-auto flex h-9 max-w-[1400px] items-center justify-center px-5 text-center font-display text-[11px] uppercase tracking-[0.2em]"
      >
        {messages[index]}
      </p>
    </div>
  );
}
