"use client";

import { useSyncExternalStore } from "react";
import * as store from "@/lib/cart-store";

/**
 * Acesso ao carrinho.
 *
 * Não há Provider: o estado vive no store externo (`lib/cart-store`), então
 * qualquer componente pode ler/alterar o carrinho sem árvore de contexto.
 */
export function useCart() {
  const { items, count, subtotal, ready } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );

  return {
    items,
    count,
    subtotal,
    ready,
    addItem: store.addItem,
    updateQuantity: store.updateQuantity,
    removeItem: store.removeItem,
    clear: store.clear,
  };
}
