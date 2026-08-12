import type { Category, Product, Testimonial } from "@/lib/types";

/**
 * ---------------------------------------------------------------------------
 * SEED / FALLBACK DO CATÁLOGO
 * ---------------------------------------------------------------------------
 * Fonte de verdade em produção = Supabase (tabela `products`). Este arquivo é
 * usado quando as variáveis do Supabase não estão configuradas, para que o
 * layout seja navegável em dev/preview sem depender do banco.
 *
 * Nomes e preços foram transcritos do catálogo real da marca. As imagens são
 * placeholders LOCAIS (`/public/placeholders`) — nunca aponte para o WordPress
 * antigo nem para domínios externos: foi o que quebrou as imagens antes.
 * Ao migrar, suba as fotos no Supabase Storage e grave a URL pública em
 * `products.images`.
 */

export const categories: Category[] = [
  {
    slug: "vestidos",
    name: "Vestidos",
    blurb: "Do casual ao festa, com caimento impecável.",
  },
  {
    slug: "conjuntos",
    name: "Conjuntos",
    blurb: "Look pronto em duas peças que combinam sozinhas.",
  },
  {
    slug: "calcas",
    name: "Calças",
    blurb: "Wide leg, cargo e alfaiataria para todo dia.",
  },
  {
    slug: "blusas",
    name: "Blusas",
    blurb: "Básicas versáteis que resolvem qualquer combinação.",
  },
  {
    slug: "croppeds",
    name: "Croppeds",
    blurb: "As peças mais desejadas pelas nossas clientes.",
  },
  {
    slug: "saias-e-shorts",
    name: "Saias e Shorts",
    blurb: "Conforto e movimento com muito estilo.",
  },
  { slug: "bodys", name: "Bodys", blurb: "Modelagem que valoriza o corpo." },
  {
    slug: "acessorios",
    name: "Acessórios",
    blurb: "O detalhe que finaliza o look.",
  },
];

const SIZES_PMG = ["P", "M", "G", "GG"];

const grade = (sizes: string[], soldOut: string[] = []) =>
  sizes.map((size) => ({ size, inStock: !soldOut.includes(size) }));

export const products: Product[] = [
  {
    id: "vv-001",
    slug: "cropped-corset-flor",
    name: "Cropped Corset Flor",
    category: "croppeds",
    price: 7990,
    compareAtPrice: 9990,
    description:
      "Cropped modelagem corset com estrutura firme e acabamento em barbatanas. Fecha por zíper invisível nas costas e acompanha o corpo sem marcar.",
    composition: "96% poliamida, 4% elastano",
    colors: ["Rosé", "Preto"],
    variants: grade(SIZES_PMG, ["GG"]),
    images: [
      {
        url: "/placeholders/produto-01.svg",
        alt: "Cropped Corset Flor em modelagem estruturada, vista frontal",
      },
      {
        url: "/placeholders/produto-06.svg",
        alt: "Cropped Corset Flor visto de costas, com fechamento em zíper",
      },
    ],
    isBestSeller: true,
  },
  {
    id: "vv-002",
    slug: "saia-basica-de-poliamida",
    name: "Saia Básica de Poliamida",
    category: "saias-e-shorts",
    price: 5990,
    description:
      "Saia básica em poliamida com cós alto e toque macio. Peça-curinga que combina com cropped, body ou blusa de alfaiataria.",
    composition: "90% poliamida, 10% elastano",
    colors: ["Preto", "Off white", "Marrom"],
    variants: grade(SIZES_PMG),
    images: [
      {
        url: "/placeholders/produto-02.svg",
        alt: "Saia Básica de Poliamida com cós alto, vista frontal",
      },
      {
        url: "/placeholders/produto-08.svg",
        alt: "Detalhe do caimento da Saia Básica de Poliamida",
      },
    ],
    isBestSeller: true,
  },
  {
    id: "vv-003",
    slug: "wide-leg-cargo-bege-alcance",
    name: "Wide Leg Cargo Bege Alcance",
    category: "calcas",
    price: 25990,
    description:
      "Calça wide leg cargo com bolsos utilitários laterais e cintura alta. Tecido firme que sustenta o volume da perna sem perder o conforto.",
    composition: "100% algodão",
    colors: ["Bege"],
    variants: grade(["36", "38", "40", "42", "44"], ["44"]),
    images: [
      {
        url: "/placeholders/produto-03.svg",
        alt: "Calça Wide Leg Cargo bege de cintura alta, vista frontal",
      },
      {
        url: "/placeholders/produto-04.svg",
        alt: "Detalhe dos bolsos cargo laterais da calça wide leg bege",
      },
    ],
    isNew: true,
  },
  {
    id: "vv-004",
    slug: "top-tube-suplex",
    name: "Top Tube Suplex",
    category: "blusas",
    price: 3990,
    description:
      "Top tube em suplex de compressão leve, sem alças e com elástico interno que mantém a peça no lugar.",
    composition: "88% poliamida, 12% elastano",
    colors: ["Preto", "Branco", "Rosé"],
    variants: grade(["Único"]),
    images: [
      {
        url: "/placeholders/produto-05.svg",
        alt: "Top Tube em suplex sem alças, vista frontal",
      },
      {
        url: "/placeholders/produto-01.svg",
        alt: "Top Tube em suplex, detalhe do acabamento do decote",
      },
    ],
  },
  {
    id: "vv-005",
    slug: "blusa-alca-grossa-de-suplex",
    name: "Blusa Alça Grossa de Suplex",
    category: "blusas",
    price: 3990,
    description:
      "Blusa de alça grossa em suplex, decote reto e comprimento na cintura. Ideal para compor com saia ou alfaiataria.",
    composition: "88% poliamida, 12% elastano",
    colors: ["Preto", "Off white"],
    variants: grade(SIZES_PMG),
    images: [
      {
        url: "/placeholders/produto-06.svg",
        alt: "Blusa de alça grossa em suplex com decote reto, vista frontal",
      },
      {
        url: "/placeholders/produto-02.svg",
        alt: "Blusa de alça grossa em suplex vista de costas",
      },
    ],
  },
  {
    id: "vv-006",
    slug: "cropped-tomara-que-caia-nozinho-suplex",
    name: "Cropped Tomara Que Caia Nozinho Suplex",
    category: "croppeds",
    price: 2990,
    compareAtPrice: 3990,
    description:
      "Cropped tomara que caia com nozinho frontal em suplex. Elástico embutido no busto para melhor sustentação.",
    composition: "88% poliamida, 12% elastano",
    colors: ["Preto", "Rosé", "Verde"],
    variants: grade(["P", "M", "G"]),
    images: [
      {
        url: "/placeholders/produto-07.svg",
        alt: "Cropped tomara que caia com nozinho frontal, vista frontal",
      },
      {
        url: "/placeholders/produto-03.svg",
        alt: "Detalhe do nozinho frontal do cropped em suplex",
      },
    ],
    isBestSeller: true,
  },
  {
    id: "vv-007",
    slug: "body-cavado-manga-longa-suplex",
    name: "Body Cavado Manga Longa Suplex",
    category: "bodys",
    price: 5990,
    description:
      "Body cavado de manga longa em suplex, com fechamento por botões de pressão no gancho e modelagem que alonga a silhueta.",
    composition: "88% poliamida, 12% elastano",
    colors: ["Preto", "Marrom"],
    variants: grade(SIZES_PMG, ["P"]),
    images: [
      {
        url: "/placeholders/produto-04.svg",
        alt: "Body cavado de manga longa em suplex, vista frontal",
      },
      {
        url: "/placeholders/produto-05.svg",
        alt: "Body cavado de manga longa visto de costas",
      },
    ],
    isNew: true,
  },
  {
    id: "vv-008",
    slug: "bata-tule",
    name: "Bata Tule",
    category: "blusas",
    price: 5990,
    description:
      "Bata em tule com modelagem ampla e mangas fluidas. Peça leve para sobrepor top ou body.",
    composition: "100% poliamida",
    colors: ["Preto", "Off white"],
    variants: grade(["Único"]),
    images: [
      {
        url: "/placeholders/produto-08.svg",
        alt: "Bata em tule de modelagem ampla com mangas fluidas",
      },
      {
        url: "/placeholders/produto-07.svg",
        alt: "Detalhe da transparência do tule da bata",
      },
    ],
    isNew: true,
  },
];

/**
 * ---------------------------------------------------------------------------
 * PROVA SOCIAL
 * ---------------------------------------------------------------------------
 * REGRA DA MARCA: proibido inventar depoimentos, notas ou volume de vendas.
 * Esta lista NASCE VAZIA de propósito. Enquanto estiver vazia, a home exibe
 * apenas os selos de garantia/compra segura (ver `TestimonialSection`).
 *
 * Para publicar um depoimento: obtenha autorização por escrito da cliente,
 * registre `source` e `collectedAt`, e só então adicione aqui (ou na tabela
 * `testimonials` do Supabase).
 */
export const testimonials: Testimonial[] = [];
