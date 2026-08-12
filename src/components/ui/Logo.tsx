import Link from "next/link";
import { siteConfig } from "@/lib/site";

/**
 * Wordmark da marca em texto (não em imagem): fica nítido em qualquer DPI,
 * é indexável pelo Google e não gera request de imagem no LCP.
 */
export function Logo({
  className = "",
  size = "md",
  asLink = true,
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  asLink?: boolean;
}) {
  const scale = {
    sm: "text-base tracking-[0.3em]",
    md: "text-lg tracking-[0.34em] sm:text-xl",
    lg: "text-2xl tracking-[0.36em] sm:text-3xl",
  }[size];

  const content = (
    <span
      className={`font-display font-light uppercase leading-none ${scale} ${className}`}
    >
      Vittoria Vitt
    </span>
  );

  if (!asLink) return content;

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — página inicial`}
      className="inline-block text-rose-600 transition-colors hover:text-rose-700"
    >
      {content}
    </Link>
  );
}
