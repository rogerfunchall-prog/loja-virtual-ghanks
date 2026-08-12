/**
 * Configuração central do site.
 *
 * IMPORTANTE (SEO): `siteUrl` é a única fonte de verdade do domínio canônico e
 * é usada como `metadataBase` no layout raiz. Todo Open Graph / canonical /
 * sitemap deriva daqui — foi assim que o problema de OG apontando para domínio
 * errado no site antigo deixou de ser possível.
 */
export const siteConfig = {
  name: "Vittoria Vitt",
  legalName: "Vittoria Vitt",
  tagline: "Vestindo mulheres incríveis",
  foundedYear: 2021,
  description:
    "Moda feminina de Limeira-SP para todo o Brasil. Croppeds, vestidos, conjuntos, calças e mais — peças pensadas para mulheres incríveis.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.vittoriavitt.com",
  locale: "pt-BR",
  currency: "BRL",
  cnpj: "36.126.397/0001-00",
  address: {
    street: "Rua Paraná, 57",
    district: "Vila Esteves",
    city: "Limeira",
    state: "SP",
    zip: "13480-650",
    country: "BR",
  },
  contact: {
    email: "contato@vittoriavitt.com.br",
    whatsapp: "5519996883262",
    whatsappDisplay: "(19) 99688-3262",
    hours: "Seg a sex, 10h às 19h · Sáb, 10h às 15h",
  },
  social: {
    instagram: "https://www.instagram.com/vittoriavittstore",
    tiktok: "https://www.tiktok.com/@vittoriavittstore",
    facebook: "https://www.facebook.com/profile.php?id=100079446626873",
  },
  /** Regras comerciais exibidas na vitrine. Ajuste conforme a operação. */
  commerce: {
    freeShippingThreshold: 299_00, // em centavos
    maxInstallments: 6,
    minInstallmentAmount: 20_00, // em centavos
    welcomeCoupon: "BEMVINDA",
  },
} as const;

export const whatsappLink = (
  message = "Olá! Vim pelo site e gostaria de mais informações.",
) =>
  `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
