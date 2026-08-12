import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CheckoutRedirect } from "@/components/cart/CheckoutRedirect";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Finalize sua compra em ambiente seguro.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <Container narrow className="py-14 sm:py-20">
      <h1 className="text-3xl leading-tight sm:text-4xl">Finalizar compra</h1>
      <div className="mt-8">
        <CheckoutRedirect />
      </div>
    </Container>
  );
}
