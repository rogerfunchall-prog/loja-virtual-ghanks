import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Category } from "@/lib/types";

/** Banners menores que levam para coleções específicas. */
const collections = [
  {
    label: "Novidades",
    description: "O que acabou de chegar",
    href: "/produtos?ordenar=novidades",
    image: "/placeholders/colecao-novidades.svg",
    alt: "Peças recém-chegadas da Vittoria Vitt",
  },
  {
    label: "Mais vendidos",
    description: "As favoritas das clientes",
    href: "/produtos?ordenar=relevancia",
    image: "/placeholders/colecao-mais-vendidos.svg",
    alt: "Peças mais vendidas da Vittoria Vitt",
  },
  {
    label: "Promoções",
    description: "Peças com desconto",
    href: "/produtos?ordenar=menor-preco",
    image: "/placeholders/colecao-promocoes.svg",
    alt: "Peças em promoção da Vittoria Vitt",
  },
] as const;

export function CategoryShowcase({ categories }: { categories: Category[] }) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Coleções"
          title="Encontre o look pelo que você procura"
          description="Navegue por coleção ou vá direto na categoria da peça que está faltando no seu guarda-roupa."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.label}
              href={collection.href}
              className="group relative block aspect-16/10 overflow-hidden bg-cream-100"
            >
              <Image
                src={collection.image}
                alt={collection.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                loading="lazy"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink-900/25 transition-colors group-hover:bg-ink-900/35" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl">{collection.label}</h3>
                <p className="mt-1 text-xs text-white/85">
                  {collection.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <ul className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/produtos?categoria=${category.slug}`}
                className="inline-flex border border-line bg-white px-4 py-2.5 font-display text-[11px] uppercase tracking-[0.16em] text-ink-700 transition-colors hover:border-rose-500 hover:text-rose-700"
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
