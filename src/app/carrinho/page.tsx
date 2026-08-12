import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Meu carrinho",
  description: "Revise as peças escolhidas antes de finalizar sua compra.",
  // Carrinho é página de sessão: não deve ser indexada.
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <Container className="py-10 sm:py-14">
      <h1 className="text-3xl leading-tight sm:text-4xl">Meu carrinho</h1>
      <p className="mt-3 text-sm text-ink-500">
        Confira as peças, os tamanhos e a quantidade antes de pagar.
      </p>
      <div className="mt-10">
        <CartView />
      </div>
    </Container>
  );
}
