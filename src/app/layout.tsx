import type { Metadata, Viewport } from "next";
import { Inter, Jost } from "next/font/google";
import "./globals.css";

import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getCategories } from "@/lib/products";
import { siteConfig } from "@/lib/site";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/**
 * `metadataBase` deriva de `siteConfig.siteUrl`. Assim todo Open Graph,
 * canonical e sitemap aponta para o domínio correto automaticamente — o erro de
 * OG apontando para outro domínio não pode se repetir.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    locale: "pt_BR",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
  category: "shopping",
};

export const viewport: Viewport = {
  themeColor: "#e26e83",
  colorScheme: "light",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categories = await getCategories();

  // Dados estruturados da loja — ajuda o Google a entender a marca.
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    url: siteConfig.siteUrl,
    foundingDate: String(siteConfig.foundedYear),
    email: siteConfig.contact.email,
    telephone: `+${siteConfig.contact.whatsapp}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.zip,
      addressCountry: siteConfig.address.country,
    },
    sameAs: Object.values(siteConfig.social),
  };

  return (
    <html
      lang="pt-BR"
      className={`${jost.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-60 focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Ir para o conteúdo
        </a>

        <AnnouncementBar />
        <Header categories={categories} />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer categories={categories} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </body>
    </html>
  );
}
