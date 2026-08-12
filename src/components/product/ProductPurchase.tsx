"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart/useCart";
import { Button, buttonClass } from "@/components/ui/Button";
import { CheckIcon, MinusIcon, PlusIcon } from "@/components/ui/Icons";
import { MAX_QUANTITY_PER_ITEM, toCartItem } from "@/lib/cart";
import type { Product } from "@/lib/types";

/** Seleção de cor/tamanho/quantidade e ações de compra. */
export function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();

  const firstAvailable = product.variants.find((variant) => variant.inStock);
  const [size, setSize] = useState(firstAvailable?.size ?? "");
  const [color, setColor] = useState(product.colors[0] ?? "Único");
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState<string | null>(null);

  const soldOut = !firstAvailable;

  const handleAdd = (redirect: boolean) => {
    if (!size) {
      setFeedback("Escolha um tamanho para continuar.");
      return;
    }
    addItem(toCartItem(product, size, color, quantity));
    if (redirect) {
      router.push("/carrinho");
      return;
    }
    setFeedback("Peça adicionada ao carrinho.");
    window.setTimeout(() => setFeedback(null), 2500);
  };

  if (soldOut) {
    return (
      <div className="border border-line bg-cream-100 p-5">
        <p className="font-display text-[13px] uppercase tracking-[0.16em] text-ink-900">
          Peça esgotada
        </p>
        <p className="mt-2 text-sm text-ink-500">
          Essa grade acabou. Avise-nos pelo WhatsApp se quiser ser lembrada
          quando repor, ou veja peças parecidas.
        </p>
        <Link href="/produtos" className={buttonClass("outline", "sm", "mt-4")}>
          Ver peças disponíveis
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {product.colors.length > 1 ? (
        <fieldset>
          <legend className="eyebrow mb-3 text-ink-300">
            Cor: <span className="text-ink-900">{color}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setColor(option)}
                aria-pressed={option === color}
                className={`border px-4 py-2.5 text-xs transition-colors ${
                  option === color
                    ? "border-ink-900 bg-ink-900 text-white"
                    : "border-line bg-white text-ink-700 hover:border-ink-300"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      <fieldset>
        <legend className="eyebrow mb-3 text-ink-300">Tamanho</legend>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((variant) => {
            const selected = variant.size === size;
            return (
              <button
                key={variant.size}
                type="button"
                disabled={!variant.inStock}
                onClick={() => {
                  setSize(variant.size);
                  setFeedback(null);
                }}
                aria-pressed={selected}
                aria-label={
                  variant.inStock
                    ? `Tamanho ${variant.size}`
                    : `Tamanho ${variant.size} esgotado`
                }
                className={`min-w-12 border px-3 py-2.5 font-display text-[12px] uppercase tracking-[0.12em] transition-colors ${
                  selected
                    ? "border-ink-900 bg-ink-900 text-white"
                    : "border-line bg-white text-ink-700 hover:border-ink-300"
                } ${!variant.inStock ? "cursor-not-allowed text-ink-300 line-through opacity-60" : ""}`}
              >
                {variant.size}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="flex items-center gap-4">
        <p className="eyebrow text-ink-300">Quantidade</p>
        <div className="flex items-center border border-line bg-white">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            disabled={quantity <= 1}
            aria-label="Diminuir quantidade"
            className="p-2.5 text-ink-700 disabled:opacity-40"
          >
            <MinusIcon width={16} height={16} />
          </button>
          <span
            aria-live="polite"
            className="w-10 text-center text-sm text-ink-900"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() =>
              setQuantity((value) => Math.min(MAX_QUANTITY_PER_ITEM, value + 1))
            }
            disabled={quantity >= MAX_QUANTITY_PER_ITEM}
            aria-label="Aumentar quantidade"
            className="p-2.5 text-ink-700 disabled:opacity-40"
          >
            <PlusIcon width={16} height={16} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Button size="lg" onClick={() => handleAdd(true)}>
          Eu quero!
        </Button>
        <Button variant="outline" size="lg" onClick={() => handleAdd(false)}>
          Adicionar ao carrinho
        </Button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={`flex items-center gap-2 text-sm ${
          feedback ? "text-ink-700" : "sr-only"
        }`}
      >
        {feedback ? (
          <>
            <CheckIcon width={16} height={16} className="text-rose-600" />
            {feedback}
          </>
        ) : null}
      </p>
    </div>
  );
}
