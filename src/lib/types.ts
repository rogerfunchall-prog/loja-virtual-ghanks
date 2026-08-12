/** Contratos de dados do catálogo. Espelham as tabelas do Supabase. */

export type CategorySlug =
  | "vestidos"
  | "conjuntos"
  | "calcas"
  | "blusas"
  | "croppeds"
  | "saias-e-shorts"
  | "bodys"
  | "acessorios";

export type Category = {
  slug: CategorySlug;
  name: string;
  /** Frase curta usada nos banners de categoria. */
  blurb: string;
};

export type ProductImage = {
  url: string;
  alt: string;
};

export type ProductVariant = {
  /** Tamanho comercial: P, M, G, GG, único… */
  size: string;
  /** false quando a grade esgotou — o botão de compra é desabilitado. */
  inStock: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  /** Preço em centavos. Evita erro de ponto flutuante em soma de carrinho. */
  price: number;
  /** Preço "de" (antes do desconto), em centavos. */
  compareAtPrice?: number;
  description: string;
  composition?: string;
  colors: string[];
  variants: ProductVariant[];
  /** [0] = foto principal, [1] = foto de hover no card. */
  images: ProductImage[];
  isNew?: boolean;
  isBestSeller?: boolean;
};

export type ProductFilters = {
  category?: string;
  size?: string;
  color?: string;
  maxPrice?: number;
  sort?: "relevancia" | "menor-preco" | "maior-preco" | "novidades";
};

/** Depoimento de cliente. Só entra no site com autorização real da cliente. */
export type Testimonial = {
  id: string;
  author: string;
  city?: string;
  quote: string;
  /** Data de coleta — usada para auditoria da prova social. */
  collectedAt: string;
  source: "instagram" | "whatsapp" | "google" | "formulario";
};
