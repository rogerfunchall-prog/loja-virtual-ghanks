"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/useCart";
import { Button, ButtonLink, buttonClass } from "@/components/ui/Button";
import {
  LockIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from "@/components/ui/Icons";
import { MAX_QUANTITY_PER_ITEM } from "@/lib/cart";
import { formatInstallments, formatPrice } from "@/lib/format";
import { siteConfig } from "@/lib/site";

/**
 * Carrinho completo.
 *
 * O frete NÃO é calculado aqui: o cálculo real por CEP acontece no Checkout da
 * Stripe (shipping options). Mostramos apenas o subtotal e o quanto falta para
 * o frete grátis, para não prometer um valor que possa mudar.
 */
export function CartView() {
  const { items, subtotal, ready, updateQuantity, removeItem } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const threshold = siteConfig.commerce.freeShippingThreshold;
  const missingForFreeShipping = Math.max(0, threshold - subtotal);

  const goToCheckout = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId,
            slug: item.slug,
            size: item.size,
            color: item.color,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        setError(
          data.error ??
            "Não conseguimos abrir o pagamento agora. Tente novamente em instantes.",
        );
        return;
      }

      // Redireciona para o Stripe Checkout (domínio da Stripe).
      window.location.href = data.url;
    } catch {
      setError("Falha de conexão. Confira sua internet e tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!ready) {
    return (
      <p className="py-20 text-center text-sm text-ink-300">
        Carregando seu carrinho…
      </p>
    );
  }

  if (items.length === 0) {
    return (
      <div className="border border-line bg-white px-6 py-20 text-center">
        <h2 className="text-2xl">Seu carrinho está vazio</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink-500">
          Que tal começar pelas peças em destaque? Elas são as favoritas das
          nossas clientes.
        </p>
        <ButtonLink href="/produtos" className="mt-7">
          Ver produtos
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
      <ul className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.key} className="flex gap-4 py-5 sm:gap-5">
            <Link
              href={`/produto/${item.slug}`}
              className="relative aspect-3/4 w-20 shrink-0 overflow-hidden bg-cream-100 sm:w-24"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="96px"
                loading="lazy"
                className="object-cover"
              />
            </Link>

            <div className="flex flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-sm leading-snug">
                    <Link
                      href={`/produto/${item.slug}`}
                      className="text-ink-900 hover:text-rose-700"
                    >
                      {item.name}
                    </Link>
                  </h2>
                  <p className="mt-1 text-xs text-ink-500">
                    Tam. {item.size} · {item.color}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.key)}
                  aria-label={`Remover ${item.name} do carrinho`}
                  className="p-1 text-ink-300 transition-colors hover:text-rose-700"
                >
                  <TrashIcon width={18} height={18} />
                </button>
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                <div className="flex items-center border border-line bg-white">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.key, item.quantity - 1)}
                    aria-label={`Diminuir quantidade de ${item.name}`}
                    className="p-2 text-ink-700"
                  >
                    <MinusIcon width={15} height={15} />
                  </button>
                  <span className="w-9 text-center text-sm">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.key, item.quantity + 1)}
                    disabled={item.quantity >= MAX_QUANTITY_PER_ITEM}
                    aria-label={`Aumentar quantidade de ${item.name}`}
                    className="p-2 text-ink-700 disabled:opacity-40"
                  >
                    <PlusIcon width={15} height={15} />
                  </button>
                </div>
                <p className="text-sm font-medium text-ink-900">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside aria-label="Resumo do pedido" className="lg:sticky lg:top-28 lg:self-start">
        <div className="border border-line bg-white p-6">
          <h2 className="eyebrow text-ink-900">Resumo</h2>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-500">Subtotal</dt>
              <dd className="text-ink-900">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-500">Frete</dt>
              <dd className="text-ink-500">calculado no checkout</dd>
            </div>
          </dl>

          {missingForFreeShipping > 0 ? (
            <p className="mt-4 border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs leading-relaxed text-rose-800">
              Falta {formatPrice(missingForFreeShipping)} para você ganhar frete
              grátis.
            </p>
          ) : (
            <p className="mt-4 border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs text-rose-800">
              Você garantiu o frete grátis.
            </p>
          )}

          <div className="mt-5 flex items-baseline justify-between border-t border-line pt-4">
            <p className="font-display text-[13px] uppercase tracking-[0.16em]">
              Total
            </p>
            <p className="text-xl font-medium">{formatPrice(subtotal)}</p>
          </div>
          {formatInstallments(subtotal) ? (
            <p className="mt-1 text-right text-xs text-ink-500">
              {formatInstallments(subtotal)}
            </p>
          ) : null}

          <Button
            size="lg"
            className="mt-6 w-full"
            onClick={goToCheckout}
            disabled={submitting}
          >
            {submitting ? "Abrindo pagamento…" : "Finalizar compra"}
          </Button>

          {error ? (
            <p role="alert" className="mt-3 text-xs leading-relaxed text-rose-700">
              {error}
            </p>
          ) : null}

          <Link
            href="/produtos"
            className={buttonClass("ghost", "sm", "mt-3 w-full")}
          >
            Continuar comprando
          </Link>

          <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-ink-500">
            <LockIcon width={15} height={15} className="mt-0.5 shrink-0 text-rose-600" />
            Pagamento processado pela Stripe. Você escolhe cartão, Pix ou boleto
            na próxima etapa.
          </p>
        </div>
      </aside>
    </div>
  );
}
