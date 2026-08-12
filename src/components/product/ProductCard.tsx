import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { QuickAddButton } from "@/components/product/QuickAddButton";
import { discountPercent, formatInstallments, formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

/**
 * Card de produto.
 *
 * - Duas imagens: a segunda aparece no hover (desktop) — só a primeira entra
 *   no LCP, a segunda usa `loading="lazy"`.
 * - `priority` deve ser usado apenas nos primeiros cards acima da dobra.
 */
export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const [primary, secondary] = product.images;
  const discount = discountPercent(product.price, product.compareAtPrice);
  const installments = formatInstallments(product.price);
  const soldOut = product.variants.every((variant) => !variant.inStock);
  const href = `/produto/${product.slug}`;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-3/4 overflow-hidden bg-cream-100">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block h-full">
          <Image
            src={primary.url}
            alt={primary.alt}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 640px) 33vw, 50vw"
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="object-cover transition-opacity duration-500 group-hover:opacity-0"
          />
          {secondary ? (
            <Image
              src={secondary.url}
              alt=""
              aria-hidden="true"
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 640px) 33vw, 50vw"
              loading="lazy"
              className="scale-105 object-cover opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
            />
          ) : null}
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {discount ? <Badge>-{discount}%</Badge> : null}
          {product.isNew && !discount ? <Badge tone="dark">Novidade</Badge> : null}
          {product.isBestSeller && !discount && !product.isNew ? (
            <Badge tone="light">Mais vendido</Badge>
          ) : null}
          {soldOut ? <Badge tone="dark">Esgotado</Badge> : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <h3 className="text-[15px] leading-snug">
          <Link
            href={href}
            className="text-ink-900 transition-colors hover:text-rose-700"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          {product.compareAtPrice ? (
            <span className="text-xs text-ink-300 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          ) : null}
          <span className="text-base font-medium text-ink-900">
            {formatPrice(product.price)}
          </span>
        </div>

        {installments ? (
          <p className="mt-1 text-xs text-ink-500">{installments}</p>
        ) : (
          <p className="mt-1 text-xs text-ink-500">à vista no Pix ou cartão</p>
        )}

        <div className="mt-4">
          <QuickAddButton product={product} />
        </div>
      </div>
    </article>
  );
}
