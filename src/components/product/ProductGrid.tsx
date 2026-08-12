import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/lib/types";

/** Grid responsivo: 2 colunas no mobile, 3 no tablet, 4 no desktop. */
export function ProductGrid({
  products,
  /** Quantos cards recebem `priority` (acima da dobra). */
  priorityCount = 0,
}: {
  products: Product[];
  priorityCount?: number;
}) {
  if (products.length === 0) {
    return (
      <p className="border border-dashed border-line bg-cream-100 px-6 py-16 text-center text-sm text-ink-500">
        Nenhuma peça encontrada com esses filtros. Tente ajustar a busca.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 xl:grid-cols-4">
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} priority={index < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
