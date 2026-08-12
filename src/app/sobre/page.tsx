import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre a marca",
  description:
    "A Vittoria Vitt nasceu em 2021 em Limeira-SP com um propósito simples: vestir mulheres incríveis. Conheça a loja, o time e como trabalhamos.",
  alternates: { canonical: "/sobre" },
  openGraph: {
    title: "Sobre a Vittoria Vitt",
    description:
      "Loja de moda feminina em Limeira-SP desde 2021, com envio para todo o Brasil.",
    url: "/sobre",
  },
};

export default function AboutPage() {
  const { address, contact, foundedYear } = siteConfig;

  return (
    <>
      <section className="relative">
        <div className="relative aspect-4/3 w-full overflow-hidden bg-cream-100 sm:aspect-21/9">
          <Image
            src="/placeholders/banner-02.svg"
            alt="Ambiente da loja Vittoria Vitt em Limeira, São Paulo"
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink-900/35" />
          <div className="absolute inset-0 flex items-center">
            <Container>
              <p className="eyebrow mb-3 text-white/85">Desde {foundedYear}</p>
              <h1 className="max-w-2xl text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
                {siteConfig.tagline}
              </h1>
            </Container>
          </div>
        </div>
      </section>

      <Container narrow className="py-14 sm:py-20">
        <div className="space-y-6 text-[15px] leading-relaxed text-ink-700">
          <p>
            A Vittoria Vitt começou em {foundedYear}, em{" "}
            {address.city}-{address.state}, com uma ideia simples: peças bem
            feitas, com caimento que funciona no corpo real, a um preço que cabe
            no dia a dia.
          </p>
          <p>
            Hoje atendemos na loja física da {address.street}, no bairro{" "}
            {address.district}, e enviamos para todo o Brasil pelo site. Cada
            grade é escolhida pensando em quem já compra com a gente — por isso
            trabalhamos com quantidades menores e reposição frequente, em vez de
            estoque parado.
          </p>
          <p>
            Não usamos foto de banco de imagens nem depoimento inventado. As
            fotos são das nossas peças e os comentários que você vê no site são
            de clientes que autorizaram a publicação. Quando não temos
            depoimento, preferimos não mostrar nada.
          </p>
        </div>

        <dl className="mt-12 grid gap-5 sm:grid-cols-3">
          {[
            { term: "Loja física", detail: `${address.street} — ${address.city}/${address.state}` },
            { term: "Atendimento", detail: contact.hours },
            { term: "Envio", detail: "Para todo o Brasil, com rastreio" },
          ].map((item) => (
            <div key={item.term} className="border border-line bg-white p-5">
              <dt className="eyebrow text-ink-300">{item.term}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-700">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 border border-line bg-cream-100 p-6 sm:p-8">
          <h2 className="text-2xl">Quer atendimento personalizado?</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-500">
            Nossa equipe ajuda você a escolher tamanho, montar look e tirar
            dúvidas sobre entrega — pelo WhatsApp, no horário comercial.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-11 items-center justify-center bg-rose-600 px-6 font-display text-xs uppercase tracking-[0.16em] text-white transition-colors hover:bg-rose-700"
            >
              Falar no WhatsApp
            </a>
            <ButtonLink href="/produtos" variant="outline">
              Ver o catálogo
            </ButtonLink>
          </div>
        </div>
      </Container>
    </>
  );
}
