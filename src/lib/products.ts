import { createClient } from "@supabase/supabase-js";
import {
  categories as fallbackCategories,
  products as fallbackProducts,
  testimonials as fallbackTestimonials,
} from "@/lib/catalog";
import type {
  Category,
  Product,
  ProductFilters,
  Testimonial,
} from "@/lib/types";

/**
 * ---------------------------------------------------------------------------
 * REPOSITÓRIO DE CATÁLOGO (Supabase)
 * ---------------------------------------------------------------------------
 * Leitura pública do catálogo, sem cookies de sessão — isso permite que as
 * páginas de vitrine sejam renderizadas estaticamente e revalidadas.
 *
 * Schema esperado no Supabase (RLS: SELECT liberado para `anon`):
 *
 *   create table products (
 *     id             text primary key,
 *     slug           text unique not null,
 *     name           text not null,
 *     category       text not null references categories(slug),
 *     price          integer not null,          -- centavos
 *     compare_at_price integer,                 -- centavos
 *     description    text not null,
 *     composition    text,
 *     colors         text[] default '{}',
 *     variants       jsonb  default '[]',       -- [{ size, inStock }]
 *     images         jsonb  default '[]',       -- [{ url, alt }]
 *     is_new         boolean default false,
 *     is_best_seller boolean default false,
 *     active         boolean default true,
 *     created_at     timestamptz default now()
 *   );
 *
 * As URLs em `images.url` devem apontar para o Supabase Storage (bucket
 * público `produtos`) ou Vercel Blob. NUNCA para o WordPress antigo.
 */

/**
 * Revalidação das páginas de vitrine, em segundos. Valor de referência:
 * cada rota declara `export const revalidate = 300` (o Next exige literal
 * estático no segment config, por isso a constante não é importada lá).
 */
export const CATALOG_REVALIDATE = 300;

type ProductRow = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  compare_at_price: number | null;
  description: string;
  composition: string | null;
  colors: string[] | null;
  variants: Product["variants"] | null;
  images: Product["images"] | null;
  is_new: boolean | null;
  is_best_seller: boolean | null;
};

function getReadClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

function mapRow(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category as Product["category"],
    price: row.price,
    compareAtPrice: row.compare_at_price ?? undefined,
    description: row.description,
    composition: row.composition ?? undefined,
    colors: row.colors ?? [],
    variants: row.variants ?? [],
    images: row.images ?? [],
    isNew: row.is_new ?? false,
    isBestSeller: row.is_best_seller ?? false,
  };
}

export async function getCategories(): Promise<Category[]> {
  const supabase = getReadClient();
  if (!supabase) return fallbackCategories;

  const { data, error } = await supabase
    .from("categories")
    .select("slug, name, blurb")
    .order("position", { ascending: true });

  if (error || !data?.length) return fallbackCategories;
  return data as Category[];
}

export async function getProducts(): Promise<Product[]> {
  const supabase = getReadClient();
  if (!supabase) return fallbackProducts;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("active", true)
    .order("created_at", { ascending: false });

  if (error || !data?.length) return fallbackProducts;
  return (data as ProductRow[]).map(mapRow);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = getReadClient();
  if (!supabase) {
    return fallbackProducts.find((p) => p.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("active", true)
    .maybeSingle();

  if (error || !data) {
    return fallbackProducts.find((p) => p.slug === slug) ?? null;
  }
  return mapRow(data as ProductRow);
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const all = await getProducts();
  const featured = all.filter((p) => p.isBestSeller || p.isNew);
  // Completa a vitrine com o restante do catálogo se faltar produto destacado.
  const rest = all.filter((p) => !featured.includes(p));
  return [...featured, ...rest].slice(0, limit);
}

export async function getRelatedProducts(
  product: Product,
  limit = 4,
): Promise<Product[]> {
  const all = await getProducts();
  const sameCategory = all.filter(
    (p) => p.category === product.category && p.id !== product.id,
  );
  const others = all.filter(
    (p) => p.category !== product.category && p.id !== product.id,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

/** Filtros e ordenação aplicados em memória — o catálogo é pequeno. */
export function filterProducts(
  products: Product[],
  filters: ProductFilters,
): Product[] {
  let list = [...products];

  if (filters.category) {
    list = list.filter((p) => p.category === filters.category);
  }
  if (filters.size) {
    list = list.filter((p) =>
      p.variants.some((v) => v.size === filters.size && v.inStock),
    );
  }
  if (filters.color) {
    list = list.filter((p) =>
      p.colors.some(
        (c) => c.toLowerCase() === filters.color!.toLowerCase(),
      ),
    );
  }
  if (filters.maxPrice) {
    list = list.filter((p) => p.price <= filters.maxPrice!);
  }

  switch (filters.sort) {
    case "menor-preco":
      list.sort((a, b) => a.price - b.price);
      break;
    case "maior-preco":
      list.sort((a, b) => b.price - a.price);
      break;
    case "novidades":
      list.sort((a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false));
      break;
    default:
      list.sort(
        (a, b) =>
          Number(b.isBestSeller ?? false) - Number(a.isBestSeller ?? false),
      );
  }

  return list;
}

export function collectFacets(products: Product[]) {
  const sizes = new Set<string>();
  const colors = new Set<string>();
  let maxPrice = 0;

  for (const product of products) {
    product.variants.forEach((v) => sizes.add(v.size));
    product.colors.forEach((c) => colors.add(c));
    maxPrice = Math.max(maxPrice, product.price);
  }

  return {
    sizes: [...sizes],
    colors: [...colors].sort((a, b) => a.localeCompare(b, "pt-BR")),
    maxPrice,
  };
}

/**
 * Depoimentos reais. Tabela `testimonials` com coluna `approved` — só entra no
 * site o que foi autorizado pela cliente. Sem registros aprovados, a home
 * mostra apenas os selos de compra segura.
 */
export async function getTestimonials(): Promise<Testimonial[]> {
  const supabase = getReadClient();
  if (!supabase) return fallbackTestimonials;

  const { data, error } = await supabase
    .from("testimonials")
    .select("id, author, city, quote, collected_at, source")
    .eq("approved", true)
    .order("collected_at", { ascending: false })
    .limit(6);

  if (error || !data?.length) return fallbackTestimonials;

  return data.map((row) => ({
    id: row.id as string,
    author: row.author as string,
    city: (row.city as string) ?? undefined,
    quote: row.quote as string,
    collectedAt: row.collected_at as string,
    source: row.source as Testimonial["source"],
  }));
}
