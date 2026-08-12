import type { ReactNode } from "react";

const tones = {
  rose: "bg-rose-600 text-white",
  dark: "bg-ink-900 text-white",
  light: "bg-white/90 text-ink-900 backdrop-blur",
} as const;

export function Badge({
  children,
  tone = "rose",
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
}) {
  return (
    <span
      className={`font-display text-[10px] uppercase tracking-[0.18em] ${tones[tone]} px-2.5 py-1`}
    >
      {children}
    </span>
  );
}
