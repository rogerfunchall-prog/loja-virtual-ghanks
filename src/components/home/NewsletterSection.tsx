import { Container } from "@/components/ui/Container";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { siteConfig } from "@/lib/site";

export function NewsletterSection() {
  return (
    <section className="bg-rose-600 py-16 text-white sm:py-20">
      <Container narrow className="text-center">
        <p className="eyebrow mb-3 text-white/80">Newsletter</p>
        <h2 className="text-3xl leading-tight sm:text-4xl">
          Descontos exclusivos em primeira mão
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/90">
          Cadastre seu e-mail para receber lançamentos e cupons antes de todo
          mundo. Na primeira compra, use o cupom{" "}
          <strong className="font-medium">
            {siteConfig.commerce.welcomeCoupon}
          </strong>
          .
        </p>
        <div className="mx-auto mt-8 max-w-lg text-left">
          <NewsletterForm />
        </div>
        <p className="mt-4 text-xs text-white/70">
          Sem spam. Você pode cancelar quando quiser.
        </p>
      </Container>
    </section>
  );
}
