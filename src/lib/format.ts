import { siteConfig } from "@/lib/site";

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** Converte centavos em moeda brasileira: 25990 -> "R$ 259,90". */
export function formatPrice(cents: number): string {
  return brl.format(cents / 100);
}

/**
 * Calcula o melhor parcelamento sem juros respeitando o valor mínimo por
 * parcela. Retorna null quando o produto só faz sentido à vista.
 */
export function installmentPlan(cents: number) {
  const { maxInstallments, minInstallmentAmount } = siteConfig.commerce;
  for (let n = maxInstallments; n >= 2; n--) {
    if (cents / n >= minInstallmentAmount) {
      return { count: n, amount: Math.round(cents / n) };
    }
  }
  return null;
}

export function formatInstallments(cents: number): string | null {
  const plan = installmentPlan(cents);
  if (!plan) return null;
  return `em até ${plan.count}x de ${formatPrice(plan.amount)} sem juros`;
}

export function discountPercent(price: number, compareAt?: number) {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
