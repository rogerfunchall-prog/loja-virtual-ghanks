"use client";

import {
  CART_STORAGE_KEY,
  MAX_QUANTITY_PER_ITEM,
  cartCount,
  cartSubtotal,
  type CartItem,
} from "@/lib/cart";

/**
 * ---------------------------------------------------------------------------
 * STORE DO CARRINHO
 * ---------------------------------------------------------------------------
 * O carrinho é um sistema externo ao React (localStorage), então usamos um
 * store com `subscribe`/`getSnapshot` consumido por `useSyncExternalStore`.
 * Isso evita hidratar estado dentro de `useEffect` (cascading renders) e dá
 * sincronização automática entre abas de graça.
 */

type Snapshot = {
  items: CartItem[];
  count: number;
  subtotal: number;
  /** true depois de ler o localStorage — evita divergência SSR/cliente. */
  ready: boolean;
};

const EMPTY: Snapshot = { items: [], count: 0, subtotal: 0, ready: false };

let snapshot: Snapshot = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();

function buildSnapshot(items: CartItem[], ready: boolean): Snapshot {
  return {
    items,
    count: cartCount(items),
    subtotal: cartSubtotal(items),
    ready,
  };
}

function readStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}

function persist(items: CartItem[]) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Modo privado / storage cheio: o carrinho segue apenas em memória.
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function setItems(items: CartItem[], options: { persist?: boolean } = {}) {
  snapshot = buildSnapshot(items, true);
  if (options.persist !== false) persist(items);
  emit();
}

export function subscribe(listener: () => void) {
  // Primeira inscrição: hidrata a partir do localStorage.
  if (!hydrated) {
    hydrated = true;
    snapshot = buildSnapshot(readStorage(), true);
  }

  listeners.add(listener);

  // Sincroniza o carrinho entre abas abertas.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== CART_STORAGE_KEY) return;
    setItems(readStorage(), { persist: false });
  };
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const getSnapshot = () => snapshot;
export const getServerSnapshot = () => EMPTY;

export function addItem(incoming: CartItem) {
  const current = snapshot.items;
  const existing = current.find((item) => item.key === incoming.key);

  setItems(
    existing
      ? current.map((item) =>
          item.key === incoming.key
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + incoming.quantity,
                  MAX_QUANTITY_PER_ITEM,
                ),
              }
            : item,
        )
      : [...current, incoming],
  );
}

export function updateQuantity(key: string, quantity: number) {
  setItems(
    quantity <= 0
      ? snapshot.items.filter((item) => item.key !== key)
      : snapshot.items.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY_PER_ITEM) }
            : item,
        ),
  );
}

export function removeItem(key: string) {
  setItems(snapshot.items.filter((item) => item.key !== key));
}

export function clear() {
  if (snapshot.items.length === 0) return;
  setItems([]);
}
