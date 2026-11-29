import type { Cart, CartItem } from "@/types";

export type CartLine = CartItem & { key: string };

export type AddToCartInput = Omit<CartItem, "quantity"> & {
  quantity?: number;
};

export interface CartContextValue {
  items: readonly CartLine[];
  cart: Cart;
  itemCount: number;
  isHydrated: boolean;
  addItem: (input: AddToCartInput) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  restoreItem: (item: CartItem) => void;
  clearCart: () => void;
}

export function getCartItemKey(item: Pick<CartItem, "productId" | "variantId">): string {
  return `${item.productId}::${item.variantId ?? ""}`;
}
