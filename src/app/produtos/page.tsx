import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductFilters } from "@/components/product/ProductFilters";
import {
  collectFacets,
  filterProducts,
  getCategories,
  getProducts,
} from "@/lib/products";
import type { ProductFilters as Filters } from "@/lib/types";

export const revalidate = 300;

type SearchParams = {
  categoria?: string;
  tamanho?: string;
  cor?: string;
  precoMax?: string;
  ordenar?: string;
  q?: string;
};

export async function generateMetadata({
  searchParams,
}: PageProps<"/produtos">): Promise<Metadata> {
  const { categoria, q } = (await searchParams) as SearchParams;
  const categories = await getCategories();
  const category = categories.find((item) => item.slug === categoria);

  if (q) {
    return {
      title: `Busca por “${q}”`,
      description: `Resultados da busca por ${q} no catálogo da Vittoria Vitt.`,
      // Páginas de busca não devem competir no índice com as categorias.
      robots: { index: false, follow: true },
    };
  }

  if (category) {
    return {
      title: category.name,
      description: `${category.name} — ${category.blurb} Envio para todo o Brasil.`,
      alternates: { canonical: `/produtos?categoria=${category.slug}` },
      openGraph: {
        title: `${category.name} | Vittoria Vitt`,
        description: category.blurb,
        url: `/produtos?categoria=${category.slug}`,
      },
    };
  }

  return {
    title: "Todas as peças",
    description:
      "Catálogo completo da Vittoria Vitt: croppeds, vestidos, conjuntos, calças, bodys, saias e mais.",
    alternates: { canonical: "/produtos" },
  };
}

export default async function ProductsPage({
  searchParams,
}: PageProps<"/produtos">) {
  const params = (await searchParams) as SearchParams;
  const [allProducts, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  const term = params.q?.trim().toLowerCase();
  const searched = term
    ? allProducts.filter((product) =>
        `${product.name} ${product.description} ${product.colors.join(" ")}`
          .toLowerCase()
          .includes(term),
      )
    : allProducts;

  const filters: Filters = {
    category: params.categoria,
    size: params.tamanho,
    color: params.cor,
    maxPrice: params.precoMax ? Number(params.precoMax) : undefined,
    sort: (params.ordenar as Filters["sort"]) ?? "relevancia",
  };

  const products = filterProducts(searched, filters);
  const facets = collectFacets(allProducts);
  const activeCategory = categories.find(
    (item) => item.slug === params.categoria,
  );

  return (
    <Container className="py-10 sm:py-14">
      <nav aria-label="Você está aqui" className="text-xs text-ink-300">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-rose-700">
              Início
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink-500">
            {activeCategory ? activeCategory.name : "Todas as peças"}
          </li>
        </ol>
      </nav>

      <header className="mt-4 max-w-2xl">
        <h1 className="text-3xl leading-tight sm:text-4xl">
          {term
            ? `Resultados para “${params.q}”`
            : (activeCategory?.name ?? "Todas as peças")}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-500">
          {activeCategory?.blurb ??
            "Seleção completa da Vittoria Vitt. Use os filtros para encontrar a peça ideal."}
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-12">
        <aside aria-label="Filtros de produto">
          <Suspense
            fallback={<p className="text-sm text-ink-300">Carregando filtros…</p>}
          >
            <ProductFilters
              categories={categories}
              facets={facets}
              total={products.length}
            />
          </Suspense>
        </aside>

        <div>
          <p className="mb-6 hidden text-xs text-ink-500 lg:block">
            {products.length} {products.length === 1 ? "peça" : "peças"}
          </p>
          <ProductGrid products={products} priorityCount={4} />
        </div>
      </div>
    </Container>
  );
}
