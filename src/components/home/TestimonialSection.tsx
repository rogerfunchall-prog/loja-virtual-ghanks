import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ChatIcon, LockIcon, RefreshIcon, TruckIcon } from "@/components/ui/Icons";
import { formatPrice } from "@/lib/format";
import { siteConfig, whatsappLink } from "@/lib/site";
import type { Testimonial } from "@/lib/types";

const seals = [
  {
    Icon: LockIcon,
    title: "Compra segura",
    text: "Checkout processado pela Stripe em ambiente criptografado. Não armazenamos dados do seu cartão.",
  },
  {
    Icon: TruckIcon,
    title: "Envio com rastreio",
    text: `Enviamos para todo o Brasil. Frete grátis em compras acima de ${formatPrice(
      siteConfig.commerce.freeShippingThreshold,
    )}.`,
  },
  {
    Icon: RefreshIcon,
    title: "7 dias para trocar",
    text: "Direito de arrependimento garantido pelo Código de Defesa do Consumidor, sem burocracia.",
  },
  {
    Icon: ChatIcon,
    title: "Atendimento humano",
    text: `Fale com a nossa equipe no WhatsApp ${siteConfig.contact.whatsappDisplay}. ${siteConfig.contact.hours}.`,
  },
] as const;

const sourceLabel: Record<Testimonial["source"], string> = {
  instagram: "Depoimento enviado pelo Instagram",
  whatsapp: "Depoimento enviado pelo WhatsApp",
  google: "Avaliação publicada no Google",
  formulario: "Depoimento enviado pelo formulário do site",
};

/**
 * ---------------------------------------------------------------------------
 * PROVA SOCIAL — POLÍTICA DA MARCA
 * ---------------------------------------------------------------------------
 * Só exibimos depoimentos REAIS e autorizados. Quando não há nenhum aprovado,
 * a seção mostra apenas os selos de garantia/segurança — nunca um depoimento
 * genérico de exemplo. Não inclua números de vendas ou notas médias sem uma
 * fonte auditável (ex.: integração com Google Reviews / Trustvox).
 */
export function TestimonialSection({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const hasTestimonials = testimonials.length > 0;

  return (
    <section className="border-y border-line bg-cream-100 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Por que comprar aqui"
          title={
            hasTestimonials
              ? "O que as nossas clientes dizem"
              : "Transparência do começo ao fim"
          }
          description={
            hasTestimonials
              ? "Depoimentos publicados com autorização das clientes."
              : "Somos uma loja de Limeira-SP desde 2021, com endereço físico e CNPJ abertos. Preferimos não publicar depoimento nenhum a publicar um depoimento inventado."
          }
        />

        {hasTestimonials ? (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <li
                key={testimonial.id}
                className="flex flex-col border border-line bg-white p-6"
              >
                <blockquote className="flex-1 text-sm leading-relaxed text-ink-700">
                  “{testimonial.quote}”
                </blockquote>
                <footer className="mt-5">
                  <p className="font-display text-[13px] uppercase tracking-[0.14em] text-ink-900">
                    {testimonial.author}
                  </p>
                  {testimonial.city ? (
                    <p className="mt-0.5 text-xs text-ink-500">
                      {testimonial.city}
                    </p>
                  ) : null}
                  <p className="mt-2 text-[11px] text-ink-300">
                    {sourceLabel[testimonial.source]}
                  </p>
                </footer>
              </li>
            ))}
          </ul>
        ) : null}

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {seals.map(({ Icon, title, text }) => (
            <li key={title} className="border border-line bg-white p-6">
              <Icon width={24} height={24} className="text-rose-600" />
              <h3 className="mt-4 font-display text-[13px] uppercase tracking-[0.16em] text-ink-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{text}</p>
            </li>
          ))}
        </ul>

        {!hasTestimonials ? (
          <p className="mt-8 text-center text-sm text-ink-500">
            Comprou com a gente?{" "}
            <a
              href={whatsappLink(
                "Olá! Quero deixar meu depoimento sobre a compra que fiz.",
              )}
              target="_blank"
              rel="noreferrer noopener"
              className="text-rose-700 underline underline-offset-4"
            >
              Conte pra nós no WhatsApp
            </a>{" "}
            — publicamos com a sua autorização.
          </p>
        ) : null}
      </Container>
    </section>
  );
}
