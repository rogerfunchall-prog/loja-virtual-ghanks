import type { Product } from "@/lib/types";

export type CartItem = {
  /** Chave única da linha: produto + tamanho + cor. */
  key: string;
  productId: string;
  slug: string;
  name: string;
  /** Preço unitário em centavos, congelado no momento em que entrou no carrinho. */
  price: number;
  image: string;
  imageAlt: string;
  size: string;
  color: string;
  quantity: number;
};

export const CART_STORAGE_KEY = "vv-cart-v1";
export const MAX_QUANTITY_PER_ITEM = 10;

export const lineKey = (productId: string, size: string, color: string) =>
  `${productId}::${size}::${color}`;

export function toCartItem(
  product: Product,
  size: string,
  color: string,
  quantity = 1,
): CartItem {
  const image = product.images[0];
  return {
    key: lineKey(product.id, size, color),
    productId: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    image: image?.url ?? "/placeholders/produto-02.svg",
    imageAlt: image?.alt ?? product.name,
    size,
    color,
    quantity,
  };
}

export const cartSubtotal = (items: CartItem[]) =>
  items.reduce((total, item) => total + item.price * item.quantity, 0);

export const cartCount = (items: CartItem[]) =>
  items.reduce((total, item) => total + item.quantity, 0);
