import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Imagem Open Graph gerada no build. O Next resolve a URL absoluta a partir do
 * `metadataBase` (siteConfig.siteUrl), então o card social sempre aponta para o
 * domínio correto.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #fdf3f5 0%, #f6ccd4 100%)",
        }}
      >
        <div
          style={{
            fontSize: 78,
            letterSpacing: 26,
            color: "#cf5570",
            textTransform: "uppercase",
            fontWeight: 300,
          }}
        >
          Vittoria Vitt
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            letterSpacing: 6,
            color: "#3d3438",
            textTransform: "uppercase",
          }}
        >
          {siteConfig.tagline}
        </div>
        <div style={{ marginTop: 56, fontSize: 22, color: "#6b5f64" }}>
          Moda feminina · Limeira-SP · Enviamos para todo o Brasil
        </div>
      </div>
    ),
    size,
  );
}
