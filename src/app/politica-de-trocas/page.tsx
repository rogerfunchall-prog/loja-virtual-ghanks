import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { siteConfig, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trocas e devoluções",
  description:
    "Como trocar ou devolver uma peça comprada na Vittoria Vitt: prazos, condições e passo a passo.",
  alternates: { canonical: "/politica-de-trocas" },
};

/**
 * Conteúdo baseado no Código de Defesa do Consumidor (art. 49 — 7 dias de
 * arrependimento em compras online). Antes de publicar, valide os prazos
 * internos com a operação da loja.
 */
const sections = [
  {
    title: "Prazo para desistir da compra",
    body: [
      "Você tem até 7 dias corridos, contados a partir do recebimento, para desistir da compra sem precisar justificar o motivo — é o direito de arrependimento garantido pelo art. 49 do Código de Defesa do Consumidor.",
      "Nesse caso, devolvemos o valor integral pago, incluindo o frete.",
    ],
  },
  {
    title: "Troca por tamanho ou modelo",
    body: [
      "Aceitamos troca em até 30 dias corridos do recebimento, desde que a peça esteja sem sinais de uso, sem odores, com a etiqueta original e na embalagem.",
      "A primeira troca por tamanho tem o frete de envio por nossa conta. Trocas seguintes do mesmo pedido têm o frete pago pela cliente.",
    ],
  },
  {
    title: "Peça com defeito",
    body: [
      "Se a peça chegar com defeito de fabricação, você tem 30 dias para nos avisar. Assim que confirmarmos, escolhemos junto com você entre troca pela mesma peça, troca por outra de valor equivalente ou reembolso integral.",
      "Nesse caso, todos os custos de envio são nossos.",
    ],
  },
  {
    title: "O que não trocamos",
    body: [
      "Por questões de higiene, calcinhas, biquínis e demais peças íntimas só são trocadas se a embalagem estiver intacta e o selo de higiene não tiver sido removido.",
      "Também não aceitamos peças lavadas, ajustadas, com maquiagem, perfume ou marcas de uso.",
    ],
  },
  {
    title: "Como solicitar",
    body: [
      "1. Fale com a gente no WhatsApp informando o número do pedido e o motivo.",
      "2. Nossa equipe confirma a elegibilidade e envia o código de postagem ou o endereço de devolução.",
      "3. Ao recebermos a peça, fazemos a conferência em até 3 dias úteis e concluímos a troca ou o reembolso.",
    ],
  },
  {
    title: "Prazo de reembolso",
    body: [
      "Compras no cartão são estornadas pela Stripe e o crédito aparece na fatura conforme o prazo da operadora — normalmente em até duas faturas.",
      "Pagamentos em Pix ou boleto são devolvidos por transferência em até 10 dias úteis após a conferência da peça.",
    ],
  },
];

export default function ExchangePolicyPage() {
  return (
    <Container narrow className="py-14 sm:py-20">
      <h1 className="text-3xl leading-tight sm:text-4xl">
        Trocas e devoluções
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-ink-500">
        Queremos que a peça sirva e que você goste de verdade. Se algo não deu
        certo, resolvemos — sem burocracia e sem letra miúda.
      </p>

      <div className="mt-12 space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl">{section.title}</h2>
            <div className="mt-3 space-y-3">
              {section.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15px] leading-relaxed text-ink-700"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-14 border border-line bg-cream-100 p-6">
        <h2 className="text-lg">Precisa de ajuda com uma troca?</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          Fale com nossa equipe no WhatsApp{" "}
          <a
            href={whatsappLink("Olá! Preciso de ajuda com uma troca.")}
            target="_blank"
            rel="noreferrer noopener"
            className="text-rose-700 underline underline-offset-4"
          >
            {siteConfig.contact.whatsappDisplay}
          </a>{" "}
          ou escreva para{" "}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="text-rose-700 underline underline-offset-4"
          >
            {siteConfig.contact.email}
          </a>
          . {siteConfig.contact.hours}.
        </p>
      </div>
    </Container>
  );
}
