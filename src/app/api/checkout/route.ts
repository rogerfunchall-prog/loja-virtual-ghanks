import { NextResponse } from "next/server";
import { z } from "zod";
import { getStripe } from "@/lib/stripe";
import { getProductBySlug } from "@/lib/products";
import { siteConfig } from "@/lib/site";

/**
 * ---------------------------------------------------------------------------
 * POST /api/checkout — cria a Stripe Checkout Session
 * ---------------------------------------------------------------------------
 * SEGURANÇA: o cliente envia apenas `slug`, `size`, `color` e `quantity`.
 * O PREÇO É SEMPRE LIDO DO SERVIDOR (Supabase/catálogo). Nunca confie em preço
 * vindo do browser — seria possível comprar por R$ 0,01.
 *
 * Próximos passos da integração (fora do escopo do layout):
 *  1. Webhook `checkout.session.completed` em /api/stripe/webhook para gravar
 *     o pedido em `orders` no Supabase e baixar estoque.
 *  2. Vincular `client_reference_id` ao `auth.users.id` quando a cliente
 *     estiver logada, para o pedido aparecer em /conta.
 */
const bodySchema = z.object({
  items: z
    .array(
      z.object({
        slug: z.string().min(1),
        size: z.string().min(1),
        color: z.string().min(1),
        quantity: z.number().int().min(1).max(10),
      }),
    )
    .min(1)
    .max(50),
});

export async function POST(request: Request) {
  const stripe = getStripe();

  if (!stripe) {
    return NextResponse.json(
      {
        error:
          "Pagamento indisponível: configure STRIPE_SECRET_KEY no ambiente.",
      },
      { status: 503 },
    );
  }

  let parsed;
  try {
    parsed = bodySchema.parse(await request.json());
  } catch {
    return NextResponse.json(
      { error: "Carrinho inválido." },
      { status: 400 },
    );
  }

  // Revalida cada item contra o catálogo do servidor.
  const lineItems = [];
  for (const item of parsed.items) {
    const product = await getProductBySlug(item.slug);
    if (!product) {
      return NextResponse.json(
        { error: `A peça "${item.slug}" não está mais disponível.` },
        { status: 409 },
      );
    }

    const variant = product.variants.find((v) => v.size === item.size);
    if (!variant?.inStock) {
      return NextResponse.json(
        {
          error: `O tamanho ${item.size} de "${product.name}" acabou. Atualize seu carrinho.`,
        },
        { status: 409 },
      );
    }

    lineItems.push({
      quantity: item.quantity,
      price_data: {
        currency: siteConfig.currency.toLowerCase(),
        // Preço de verdade, direto da base — não do browser.
        unit_amount: product.price,
        product_data: {
          name: product.name,
          description: `Tamanho ${item.size} · ${item.color}`,
          images: product.images[0]
            ? [new URL(product.images[0].url, siteConfig.siteUrl).toString()]
            : undefined,
          metadata: {
            productId: product.id,
            slug: product.slug,
            size: item.size,
            color: item.color,
          },
        },
      },
    });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      locale: "pt-BR",
      success_url: `${siteConfig.siteUrl}/checkout/sucesso?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteConfig.siteUrl}/carrinho`,
      // Endereço de entrega coletado pela própria Stripe.
      shipping_address_collection: { allowed_countries: ["BR"] },
      phone_number_collection: { enabled: true },
      allow_promotion_codes: true,
      automatic_tax: { enabled: false },
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "A Stripe não retornou a URL de pagamento." },
        { status: 502 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[checkout] falha ao criar sessão Stripe:", error);
    return NextResponse.json(
      { error: "Não foi possível iniciar o pagamento. Tente novamente." },
      { status: 500 },
    );
  }
}
