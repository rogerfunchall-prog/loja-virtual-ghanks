import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LoginForm } from "@/components/account/LoginForm";
import { formatPrice } from "@/lib/format";
import { siteConfig, whatsappLink } from "@/lib/site";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Minha conta",
  description: "Acompanhe seus pedidos e atualize seus dados.",
  robots: { index: false, follow: true },
};

type OrderRow = {
  id: string;
  created_at: string;
  status: string;
  total: number;
  tracking_code: string | null;
};

const statusLabel: Record<string, string> = {
  pending: "Aguardando pagamento",
  paid: "Pagamento aprovado",
  shipped: "Enviado",
  delivered: "Entregue",
  canceled: "Cancelado",
  refunded: "Reembolsado",
};

/**
 * Área do cliente.
 *
 * A sessão vem do Supabase Auth (cookies). Os pedidos são gravados pelo webhook
 * da Stripe na tabela `orders` (RLS: cada cliente vê só os próprios pedidos):
 *
 *   create policy "orders_owner" on orders
 *     for select using (auth.uid() = user_id);
 */
export default async function AccountPage() {
  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return (
      <Container narrow className="py-14 sm:py-20">
        <h1 className="text-3xl leading-tight sm:text-4xl">Minha conta</h1>
        <div className="mt-8 border border-line bg-white p-6">
          <p className="text-sm leading-relaxed text-ink-500">
            A área do cliente depende do Supabase. Configure{" "}
            <code className="bg-cream-100 px-1.5 py-0.5 text-xs">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            e{" "}
            <code className="bg-cream-100 px-1.5 py-0.5 text-xs">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>{" "}
            no ambiente para ativar login e histórico de pedidos.
          </p>
          <p className="mt-4 text-sm text-ink-500">
            Enquanto isso, consulte seu pedido pelo{" "}
            <a
              href={whatsappLink("Olá! Quero consultar o status do meu pedido.")}
              target="_blank"
              rel="noreferrer noopener"
              className="text-rose-700 underline underline-offset-4"
            >
              WhatsApp {siteConfig.contact.whatsappDisplay}
            </a>
            .
          </p>
        </div>
      </Container>
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <Container narrow className="py-14 sm:py-20">
        <h1 className="text-3xl leading-tight sm:text-4xl">Minha conta</h1>
        <p className="mt-3 text-sm text-ink-500">
          Entre para acompanhar seus pedidos e agilizar a próxima compra.
        </p>
        <div className="mt-8">
          <LoginForm />
        </div>
      </Container>
    );
  }

  const { data: orders } = await supabase
    .from("orders")
    .select("id, created_at, status, total, tracking_code")
    .order("created_at", { ascending: false })
    .limit(20);

  const list = (orders ?? []) as OrderRow[];

  return (
    <Container className="py-14 sm:py-20">
      <h1 className="text-3xl leading-tight sm:text-4xl">Minha conta</h1>
      <p className="mt-3 text-sm text-ink-500">Olá, {user.email}</p>

      <section id="pedidos" className="mt-10">
        <h2 className="eyebrow mb-5 text-ink-900">Meus pedidos</h2>

        {list.length === 0 ? (
          <div className="border border-line bg-white px-6 py-12 text-center">
            <p className="text-sm text-ink-500">
              Você ainda não tem pedidos por aqui.
            </p>
            <Link
              href="/produtos"
              className="mt-4 inline-block text-sm text-rose-700 underline underline-offset-4"
            >
              Conhecer as peças
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-line border-y border-line">
            {list.map((order) => (
              <li
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-3 py-4"
              >
                <div>
                  <p className="text-sm text-ink-900">
                    Pedido #{order.id.slice(0, 8).toUpperCase()}
                  </p>
                  <p className="mt-1 text-xs text-ink-500">
                    {new Date(order.created_at).toLocaleDateString("pt-BR")} ·{" "}
                    {statusLabel[order.status] ?? order.status}
                  </p>
                  {order.tracking_code ? (
                    <p className="mt-1 text-xs text-ink-500">
                      Rastreio: {order.tracking_code}
                    </p>
                  ) : null}
                </div>
                <p className="text-sm font-medium">{formatPrice(order.total)}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </Container>
  );
}
