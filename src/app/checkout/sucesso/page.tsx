import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { ClearCartOnMount } from "@/components/cart/ClearCartOnMount";
import { siteConfig, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pedido confirmado",
  robots: { index: false, follow: false },
};

export default function CheckoutSuccessPage() {
  return (
    <Container narrow className="py-16 text-center sm:py-24">
      <ClearCartOnMount />

      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-700">
        <CheckIcon width={26} height={26} />
      </span>

      <h1 className="mt-6 text-3xl leading-tight sm:text-4xl">
        Recebemos seu pedido!
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ink-500">
        O pagamento foi processado pela Stripe e você vai receber a confirmação
        por e-mail com os detalhes. Assim que a peça for postada, enviamos o
        código de rastreio.
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/conta">Ver meus pedidos</ButtonLink>
        <ButtonLink href="/produtos" variant="outline">
          Continuar comprando
        </ButtonLink>
      </div>

      <p className="mt-10 text-xs leading-relaxed text-ink-500">
        Dúvidas sobre o pedido? Fale com a gente no{" "}
        <a
          href={whatsappLink("Olá! Acabei de fazer um pedido no site.")}
          target="_blank"
          rel="noreferrer noopener"
          className="text-rose-700 underline underline-offset-4"
        >
          WhatsApp {siteConfig.contact.whatsappDisplay}
        </a>
        .
      </p>
    </Container>
  );
}
