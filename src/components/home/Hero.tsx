"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ChevronLeft, ChevronRight } from "@/components/ui/Icons";

type Slide = {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  /** Alt descritivo — imagens de campanha também precisam de texto alternativo. */
  alt: string;
};

/**
 * Banners de campanha. Ao integrar o CMS/Supabase, troque este array por uma
 * consulta na tabela `banners` (campos equivalentes) mantendo `alt` obrigatório.
 * As imagens ficam no Supabase Storage / Vercel Blob — nunca em domínio externo.
 */
const slides: Slide[] = [
  {
    eyebrow: "Nova coleção",
    title: "Peças que acompanham o seu movimento",
    description:
      "Croppeds, bodys e alfaiataria em modelagens pensadas para vestir bem de verdade — do trabalho ao fim de semana.",
    ctaLabel: "Ver coleção",
    ctaHref: "/produtos",
    image: "/placeholders/banner-01.svg",
    alt: "Composição de peças da nova coleção Vittoria Vitt",
  },
  {
    eyebrow: "Mais vendidos",
    title: "As favoritas das nossas clientes",
    description:
      "As modelagens que mais saem da loja em Limeira, agora com envio para todo o Brasil.",
    ctaLabel: "Comprar agora",
    ctaHref: "/produtos?ordenar=relevancia",
    image: "/placeholders/banner-02.svg",
    alt: "Seleção das peças mais vendidas da Vittoria Vitt",
  },
  {
    eyebrow: "Básicos essenciais",
    title: "A base do guarda-roupa, resolvida",
    description:
      "Suplex, poliamida e tule em cores neutras para combinar com tudo que você já tem.",
    ctaLabel: "Ver básicos",
    ctaHref: "/produtos?categoria=blusas",
    image: "/placeholders/banner-03.svg",
    alt: "Peças básicas em tons neutros da Vittoria Vitt",
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % slides.length),
      7000,
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  const go = (direction: -1 | 1) =>
    setIndex((current) => (current + direction + slides.length) % slides.length);

  return (
    <section
      aria-label="Campanhas em destaque"
      aria-roledescription="carrossel"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-4/5 w-full overflow-hidden bg-cream-100 sm:aspect-16/9 lg:aspect-[1920/750]">
        {slides.map((slide, slideIndex) => {
          const active = slideIndex === index;
          return (
            <div
              key={slide.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} de ${slides.length}`}
              aria-hidden={!active}
              className={`absolute inset-0 transition-opacity duration-700 ${
                active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="100vw"
                priority={slideIndex === 0}
                loading={slideIndex === 0 ? undefined : "lazy"}
                className="object-cover"
              />
              {/* Gradiente garante contraste AA do texto sobre a imagem */}
              <div className="absolute inset-0 bg-linear-to-t from-ink-900/55 via-ink-900/15 to-transparent sm:bg-linear-to-r sm:from-ink-900/55 sm:via-ink-900/10 sm:to-transparent" />

              <div className="absolute inset-0 flex items-end sm:items-center">
                <div className="mx-auto w-full max-w-[1400px] px-5 pb-14 sm:px-6 sm:pb-0 lg:px-10">
                  <div className="max-w-xl text-white">
                    <p className="eyebrow mb-3 text-white/85">{slide.eyebrow}</p>
                    <h1 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">
                      {slide.title}
                    </h1>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
                      {slide.description}
                    </p>
                    <ButtonLink
                      href={slide.ctaHref}
                      size="lg"
                      className="mt-7"
                      tabIndex={active ? undefined : -1}
                    >
                      {slide.ctaLabel}
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Campanha anterior"
          className="absolute left-3 top-1/2 hidden -translate-y-1/2 bg-white/85 p-2.5 text-ink-900 transition-colors hover:bg-white sm:block"
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Próxima campanha"
          className="absolute right-3 top-1/2 hidden -translate-y-1/2 bg-white/85 p-2.5 text-ink-900 transition-colors hover:bg-white sm:block"
        >
          <ChevronRight />
        </button>

        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setIndex(slideIndex)}
              aria-label={`Ir para a campanha ${slideIndex + 1}`}
              aria-current={slideIndex === index}
              className={`h-1.5 w-8 transition-colors ${
                slideIndex === index ? "bg-white" : "bg-white/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
