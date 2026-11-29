"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import type { Cart, CartItem } from "@/types";
import {
  getCartItemKey,
  type AddToCartInput,
  type CartContextValue,
  type CartLine,
} from "./types";

const STORAGE_KEY = "new-pet-store-cart-v1";

type CartAction =
  | { type: "hydrate"; items: CartItem[] }
  | { type: "add"; item: CartItem }
  | { type: "update"; key: string; quantity: number }
  | { type: "remove"; key: string }
  | { type: "restore"; item: CartItem }
  | { type: "clear" };

function normalizeQuantity(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.max(1, Math.floor(value));
}

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "hydrate":
      return action.items;

    case "add": {
      const key = getCartItemKey(action.item);
      const existing = state.find((item) => getCartItemKey(item) === key);

      if (!existing) return [...state, action.item];

      return state.map((item) =>
        getCartItemKey(item) === key
          ? {
              ...item,
              name: action.item.name,
              price: action.item.price,
              quantity: item.quantity + action.item.quantity,
              imageUrl: action.item.imageUrl ?? item.imageUrl,
              variantLabel: action.item.variantLabel ?? item.variantLabel,
              sku: action.item.sku ?? item.sku,
              currency: action.item.currency ?? item.currency,
            }
          : item,
      );
    }

    case "update":
      return state.map((item) =>
        getCartItemKey(item) === action.key
          ? { ...item, quantity: normalizeQuantity(action.quantity) }
          : item,
      );

    case "remove":
      return state.filter((item) => getCartItemKey(item) !== action.key);

    case "restore": {
      const key = getCartItemKey(action.item);
      const exists = state.some((item) => getCartItemKey(item) === key);

      if (!exists) return [...state, action.item];

      return state.map((item) =>
        getCartItemKey(item) === key ? action.item : item,
      );
    }

    case "clear":
      return [];

    default:
      return state;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isOptionalString(value: unknown): boolean {
  return value === undefined || typeof value === "string";
}

function isCartItem(value: unknown): value is CartItem {
  if (!isRecord(value)) return false;

  return (
    typeof value.productId === "string" &&
    typeof value.name === "string" &&
    typeof value.slug === "string" &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    value.price >= 0 &&
    typeof value.quantity === "number" &&
    Number.isFinite(value.quantity) &&
    value.quantity >= 1 &&
    isOptionalString(value.imageUrl) &&
    isOptionalString(value.variantId) &&
    isOptionalString(value.variantLabel) &&
    isOptionalString(value.sku) &&
    (value.currency === undefined || value.currency === "SAR")
  );
}

const CartContext = createContext<CartContextValue | null>(null);

export interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, dispatch] = useReducer(cartReducer, [] as CartItem[]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed: unknown = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            dispatch({
              type: "hydrate",
              items: parsed.filter(isCartItem).map((item) => ({
                ...item,
                quantity: normalizeQuantity(item.quantity),
              })),
            });
          }
        }
      } catch {
        setIsHydrated(true);
        return;
      }

      setIsHydrated(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      return;
    }
  }, [items, isHydrated]);

  const addItem = useCallback((input: AddToCartInput) => {
    const item: CartItem = {
      productId: input.productId,
      name: input.name,
      slug: input.slug,
      price: input.price,
      quantity: normalizeQuantity(input.quantity ?? 1),
      imageUrl: input.imageUrl,
      variantId: input.variantId,
      variantLabel: input.variantLabel,
      sku: input.sku,
      currency: input.currency ?? "SAR",
    };

    dispatch({ type: "add", item });
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    dispatch({ type: "update", key, quantity });
  }, []);

  const removeItem = useCallback((key: string) => {
    dispatch({ type: "remove", key });
  }, []);

  const restoreItem = useCallback((item: CartItem) => {
    dispatch({
      type: "restore",
      item: { ...item, quantity: normalizeQuantity(item.quantity) },
    });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "clear" });
  }, []);

  const lines = useMemo<CartLine[]>(
    () => items.map((item) => ({ ...item, key: getCartItemKey(item) })),
    [items],
  );

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items],
  );

  const cart = useMemo<Cart>(
    () => ({
      items,
      subtotal: Math.round(subtotal * 100) / 100,
      currency: "SAR",
    }),
    [items, subtotal],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items: lines,
      cart,
      itemCount,
      isHydrated,
      addItem,
      updateQuantity,
      removeItem,
      restoreItem,
      clearCart,
    }),
    [
      lines,
      cart,
      itemCount,
      isHydrated,
      addItem,
      updateQuantity,
      removeItem,
      restoreItem,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useOptionalCart(): CartContextValue | null {
  return useContext(CartContext);
}

export function useCart(): CartContextValue {
  const context = useOptionalCart();
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
