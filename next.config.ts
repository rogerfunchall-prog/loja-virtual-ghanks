import type { NextConfig } from "next";

/**
 * Domínios liberados para `next/image`.
 *
 * Regra do projeto: as imagens vivem no Supabase Storage ou no Vercel Blob.
 * NÃO adicione aqui o WordPress antigo nem qualquer domínio externo instável —
 * foi exatamente isso que quebrou as imagens do site anterior.
 */
const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

const nextConfig: NextConfig = {
  // Fixa a raiz do Turbopack neste projeto (evita herdar lockfiles de fora).
  turbopack: { root: import.meta.dirname },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      ...(supabaseHost
        ? [
            {
              protocol: "https" as const,
              hostname: supabaseHost,
              pathname: "/storage/v1/object/public/**",
            },
          ]
        : []),
      {
        protocol: "https" as const,
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
  },
};

export default nextConfig;
