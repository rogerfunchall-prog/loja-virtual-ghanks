"use client";

import { useEffect } from "react";
import { useCart } from "@/components/cart/useCart";

/**
 * Esvazia o carrinho ao chegar na página de sucesso.
 *
 * A confirmação oficial do pedido vem do webhook `checkout.session.completed`
 * (server-side). Este componente só cuida do estado local do browser.
 */
export function ClearCartOnMount() {
  const { clear } = useCart();

  useEffect(() => {
    clear();
  }, [clear]);

  return null;
}
