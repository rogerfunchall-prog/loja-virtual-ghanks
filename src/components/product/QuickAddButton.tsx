"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart/useCart";
import { buttonClass } from "@/components/ui/Button";
import { toCartItem } from "@/lib/cart";
import type { Product } from "@/lib/types";

/**
 * CTA do card de produto.
 * - Grade com um único tamanho disponível: adiciona direto ao carrinho.
 * - Grade com várias opções: leva para a página do produto para escolher.
 */
export function QuickAddButton({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const available = product.variants.filter((variant) => variant.inStock);
  const soldOut = available.length === 0;
  const needsChoice = available.length > 1 || product.colors.length > 1;

  if (soldOut) {
    return (
      <span
        className={buttonClass("outline", "sm", "w-full cursor-not-allowed opacity-45")}
        aria-disabled="true"
      >
        Esgotado
      </span>
    );
  }

  const handleClick = () => {
    if (needsChoice) {
      router.push(`/produto/${product.slug}`);
      return;
    }
    addItem(
      toCartItem(product, available[0].size, product.colors[0] ?? "Único", 1),
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={buttonClass("dark", "sm", "w-full")}
      aria-label={
        needsChoice
          ? `Escolher tamanho de ${product.name}`
          : `Adicionar ${product.name} ao carrinho`
      }
    >
      {added ? "Adicionado!" : needsChoice ? "Eu quero!" : "Adicionar"}
    </button>
  );
}
