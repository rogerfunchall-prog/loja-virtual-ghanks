"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/useCart";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { LockIcon } from "@/components/ui/Icons";
import { formatPrice } from "@/lib/format";

/**
 * Ponte para o Checkout da Stripe.
 *
 * O pagamento acontece no ambiente hospedado da Stripe (PCI-compliant), então
 * esta página apenas revalida o carrinho no servidor e redireciona. Se algo
 * falhar, a cliente vê o motivo e um caminho de volta — nunca uma tela branca.
 */
export function CheckoutRedirect() {
  const { items, subtotal, ready } = useCart();
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!ready || started.current || items.length === 0) return;
    started.current = true;

    const run = async () => {
      try {
        const response = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: items.map((item) => ({
              slug: item.slug,
              size: item.size,
              color: item.color,
              quantity: item.quantity,
            })),
          }),
        });
        const data = (await response.json()) as {
          url?: string;
          error?: string;
        };
        if (!response.ok || !data.url) {
          setError(data.error ?? "Não foi possível abrir o pagamento.");
          return;
        }
        window.location.href = data.url;
      } catch {
        setError("Falha de conexão ao abrir o pagamento.");
      }
    };

    void run();
  }, [ready, items]);

  if (!ready) {
    return <p className="text-sm text-ink-300">Carregando…</p>;
  }

  if (items.length === 0) {
    return (
      <div className="border border-line bg-white px-6 py-16 text-center">
        <h2 className="text-2xl">Nada para pagar por aqui</h2>
        <p className="mt-3 text-sm text-ink-500">
          Seu carrinho está vazio. Escolha suas peças e volte para finalizar.
        </p>
        <ButtonLink href="/produtos" className="mt-6">
          Ver produtos
        </ButtonLink>
      </div>
    );
  }

  if (error) {
    return (
      <div className="border border-line bg-white p-6">
        <h2 className="text-xl">Não conseguimos abrir o pagamento</h2>
        <p role="alert" className="mt-3 text-sm leading-relaxed text-rose-700">
          {error}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/carrinho" className={buttonClass("outline", "md")}>
            Voltar ao carrinho
          </Link>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className={buttonClass("primary", "md")}
          >
            Tentar de novo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-line bg-white p-6">
      <p className="flex items-center gap-2 font-display text-[13px] uppercase tracking-[0.16em] text-ink-900">
        <LockIcon width={16} height={16} className="text-rose-600" />
        Redirecionando para o pagamento seguro
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink-500">
        Estamos abrindo o ambiente da Stripe para você concluir a compra de{" "}
        <strong className="font-medium text-ink-900">
          {formatPrice(subtotal)}
        </strong>{" "}
        (frete calculado na próxima tela). Não feche esta janela.
      </p>
      <p className="mt-6 text-xs text-ink-300">
        Não foi redirecionada?{" "}
        <Link href="/carrinho" className="text-rose-700 underline underline-offset-4">
          volte ao carrinho
        </Link>{" "}
        e tente novamente.
      </p>
    </div>
  );
}
