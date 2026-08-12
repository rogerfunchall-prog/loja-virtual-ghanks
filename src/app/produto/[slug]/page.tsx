import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { SizeGuide } from "@/components/product/SizeGuide";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LockIcon, RefreshIcon, TruckIcon } from "@/components/ui/Icons";
import {
  discountPercent,
  formatInstallments,
  formatPrice,
} from "@/lib/format";
import { siteConfig } from "@/lib/site";
import {
  getProductBySlug,
  getProducts,
  getRelatedProducts,
} from "@/lib/products";

export const revalidate = 300;

/** Pré-renderiza todas as páginas de produto do catálogo. */
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/produto/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Peça não encontrada", robots: { index: false } };
  }

  const url = `/produto/${product.slug}`;
  const description = `${product.description} ${formatPrice(product.price)}. Envio para todo o Brasil.`;

  return {
    title: product.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${product.name} | ${siteConfig.name}`,
      description,
      // URL relativa: o Next resolve com `metadataBase` (domínio correto).
      images: [
        {
          url: product.images[0]?.url ?? "/placeholders/banner-01.svg",
          alt: product.images[0]?.alt ?? product.name,
        },
      ],
    },
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/produto/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const related = await getRelatedProducts(product, 4);
  const discount = discountPercent(product.price, product.compareAtPrice);
  const installments = formatInstallments(product.price);
  const inStock = product.variants.some((variant) => variant.inStock);
  const canonical = `${siteConfig.siteUrl}/produto/${product.slug}`;

  /**
   * Schema.org `Product` — habilita resultados ricos no Google (preço,
   * disponibilidade). `image` precisa ser URL absoluta.
   */
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    image: product.images.map(
      (image) => new URL(image.url, siteConfig.siteUrl).toString(),
    ),
    brand: { "@type": "Brand", name: siteConfig.name },
    color: product.colors.join(", ") || undefined,
    material: product.composition,
    offers: {
      "@type": "Offer",
      url: canonical,
      priceCurrency: siteConfig.currency,
      price: (product.price / 100).toFixed(2),
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: siteConfig.legalName },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: siteConfig.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Produtos",
        item: `${siteConfig.siteUrl}/produtos`,
      },
      { "@type": "ListItem", position: 3, name: product.name, item: canonical },
    ],
  };

  return (
    <>
      <Container className="py-8 sm:py-12">
        <nav aria-label="Você está aqui" className="text-xs text-ink-300">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-rose-700">
                Início
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/produtos" className="hover:text-rose-700">
                Produtos
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink-500">{product.name}</li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <ProductGallery images={product.images} productName={product.name} />

          <div className="lg:pt-2">
            <div className="flex flex-wrap items-center gap-2">
              {discount ? <Badge>-{discount}% off</Badge> : null}
              {product.isNew ? <Badge tone="dark">Novidade</Badge> : null}
              {product.isBestSeller ? (
                <Badge tone="light">Mais vendido</Badge>
              ) : null}
            </div>

            <h1 className="mt-4 text-3xl leading-tight sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              {product.compareAtPrice ? (
                <span className="text-sm text-ink-300 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              ) : null}
              <span className="text-2xl font-medium text-ink-900">
                {formatPrice(product.price)}
              </span>
            </div>
            <p className="mt-1 text-sm text-ink-500">
              {installments ?? "à vista no Pix ou cartão"}
            </p>

            <p className="mt-6 text-sm leading-relaxed text-ink-700">
              {product.description}
            </p>
            {product.composition ? (
              <p className="mt-2 text-xs text-ink-500">
                Composição: {product.composition}
              </p>
            ) : null}

            <div className="mt-8">
              <ProductPurchase product={product} />
            </div>

            <div className="mt-8 space-y-3">
              <SizeGuide />

              <ul className="grid gap-3 sm:grid-cols-3">
                <li className="border border-line bg-white p-4">
                  <TruckIcon width={18} height={18} className="text-rose-600" />
                  <p className="mt-2 text-xs leading-relaxed text-ink-500">
                    Frete grátis acima de{" "}
                    {formatPrice(siteConfig.commerce.freeShippingThreshold)}
                  </p>
                </li>
                <li className="border border-line bg-white p-4">
                  <RefreshIcon width={18} height={18} className="text-rose-600" />
                  <p className="mt-2 text-xs leading-relaxed text-ink-500">
                    7 dias para trocar ou devolver
                  </p>
                </li>
                <li className="border border-line bg-white p-4">
                  <LockIcon width={18} height={18} className="text-rose-600" />
                  <p className="mt-2 text-xs leading-relaxed text-ink-500">
                    Pagamento seguro via Stripe
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Container>

      {related.length > 0 ? (
        <Container className="pb-16 sm:pb-20">
          <SectionHeading
            align="left"
            eyebrow="Combina com"
            title="Você também vai gostar"
          />
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </Container>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
