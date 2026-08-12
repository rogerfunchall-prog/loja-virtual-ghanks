# Vittoria Vitt — Loja virtual

E-commerce de moda feminina da **Vittoria Vitt** ("Vestindo mulheres incríveis", desde 2021).
Next.js App Router + TypeScript + Tailwind CSS, catálogo no Supabase e pagamentos via Stripe.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Components) |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS v4 (tokens em `src/app/globals.css`) |
| Dados / Auth | Supabase (Postgres + Auth + Storage) |
| Pagamentos | Stripe Checkout |
| Deploy | Vercel |

## Rodando localmente

```bash
cp .env.example .env.local   # preencha as chaves
npm install
npm run dev                  # http://localhost:3000
```

O site funciona **sem** Supabase e **sem** Stripe configurados: o catálogo cai
para o seed local (`src/lib/catalog.ts`) e o checkout retorna 503 explicando o
que falta. Isso permite revisar layout sem depender de backend.

## Estrutura

```
src/
├── app/
│   ├── layout.tsx                 # metadataBase, fontes, header/footer, JSON-LD da loja
│   ├── page.tsx                   # Home
│   ├── produtos/                  # Listagem com filtros (estado na URL)
│   ├── produto/[slug]/            # PDP + Schema.org Product (SSG)
│   ├── carrinho/  checkout/       # Carrinho e ponte para o Stripe Checkout
│   ├── conta/                     # Área do cliente (Supabase Auth)
│   ├── sobre/  politica-de-trocas/
│   ├── api/checkout/route.ts      # Cria a Checkout Session (preço lido do servidor)
│   ├── opengraph-image.tsx  sitemap.ts  robots.ts
├── components/
│   ├── layout/    # AnnouncementBar, Header, Footer
│   ├── home/      # Hero, FeaturedProducts, TestimonialSection, CategoryShowcase, Newsletter
│   ├── product/   # ProductCard, ProductGrid, ProductGallery, ProductPurchase, ProductFilters, SizeGuide
│   ├── cart/      # CartProvider, CartView, CheckoutRedirect
│   ├── account/   # LoginForm
│   └── ui/        # Button, Badge, Container, SectionHeading, Logo, Icons
├── lib/
│   ├── site.ts        # domínio canônico, contato, regras comerciais
│   ├── types.ts       # contratos de dados
│   ├── catalog.ts     # seed/fallback do catálogo
│   ├── products.ts    # repositório Supabase + filtros
│   ├── cart.ts        # tipos e cálculos do carrinho
│   ├── format.ts      # moeda e parcelamento
│   ├── stripe.ts      # cliente Stripe (server-only)
│   └── supabase/      # clients browser e server
└── supabase/schema.sql  # tabelas, RLS e bucket de imagens
```

## Integração Supabase

1. Rode `supabase/schema.sql` no SQL Editor.
2. Preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Suba as fotos no bucket público `produtos` e grave a URL pública em
   `products.images` no formato `[{ "url": "...", "alt": "..." }]`.
4. Ative o provider **Email** em Authentication para o login por link mágico.

Pontos de integração estão comentados no código (`src/lib/products.ts`,
`src/lib/supabase/*`, `src/app/conta/page.tsx`).

## Integração Stripe

`POST /api/checkout` monta a Checkout Session. O browser envia apenas
`slug`, `size`, `color` e `quantity` — **o preço é sempre lido do servidor**,
então não é possível manipular valores pelo client.

Pendências de backend (fora do escopo do layout):

- Webhook `checkout.session.completed` em `/api/stripe/webhook` para gravar o
  pedido em `orders`/`order_items` e baixar estoque.
- Vincular `client_reference_id` ao `auth.users.id` para o pedido aparecer em
  `/conta`.

## Regras do projeto (não quebrar)

- **Imagens** só no Supabase Storage ou Vercel Blob. Nunca referenciar o
  WordPress antigo ou domínio externo instável — foi o que quebrou as imagens do
  site anterior. Os domínios liberados estão em `next.config.ts`.
- **Open Graph / canonical** derivam de `siteConfig.siteUrl`
  (`NEXT_PUBLIC_SITE_URL`). Não escreva domínio hardcoded em nenhum lugar.
- **Prova social** apenas real e autorizada. `testimonials` nasce vazio de
  propósito; sem depoimento aprovado a home mostra só os selos de compra segura.
  Não publicar nota média nem volume de vendas sem fonte auditável.
- **Preços em centavos** (`integer`) em todo o fluxo.
- Nada de texto, imagem ou CSS copiado de outras lojas: a paleta vem do próprio
  logotipo da marca (`#E26E83`).

## Scripts

```bash
npm run dev     # desenvolvimento
npm run build   # build de produção
npm run start   # servidor de produção
npm run lint    # ESLint
```

## Deploy (Vercel)

1. Importe o repositório na Vercel.
2. Cadastre as variáveis de `.env.example` nos ambientes Production/Preview.
3. Configure o domínio `www.vittoriavitt.com` e ajuste `NEXT_PUBLIC_SITE_URL`
   para ele.
4. Aponte o webhook da Stripe para `https://www.vittoriavitt.com/api/stripe/webhook`
   quando ele for implementado.
