import Stripe from "stripe";

/**
 * ---------------------------------------------------------------------------
 * INTEGRAÇÃO STRIPE (server-only)
 * ---------------------------------------------------------------------------
 * `STRIPE_SECRET_KEY` NUNCA pode ser importada em Client Component. Este módulo
 * só é usado em Route Handlers (`src/app/api/**`).
 *
 * A integração existente continua valendo: este arquivo apenas cria o cliente.
 * Se a conta já usa uma versão de API fixada, ajuste `apiVersion` para a mesma
 * versão usada no restante da operação para evitar divergência de webhooks.
 */
let cached: Stripe | null = null;

export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  if (cached) return cached;

  cached = new Stripe(key, {
    // Deixe sem `apiVersion` para usar a versão fixada no dashboard da conta.
    appInfo: { name: "Vittoria Vitt Store" },
  });
  return cached;
}

export const isStripeConfigured = () => Boolean(process.env.STRIPE_SECRET_KEY);
