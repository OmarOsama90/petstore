import { formatCurrency } from "@/lib/utils/currency";
import type { CartItem } from "@/types";
import { getCartProductDetails } from "./cart-product";

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  total: number;
  currency: "SAR";
  hasDiscount: boolean;
}

function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function getCartLineTotal(item: CartItem): number {
  return roundCurrency(item.price * item.quantity);
}

export function calculateCartTotals(items: readonly CartItem[]): CartTotals {
  let subtotal = 0;
  let discount = 0;

  for (const item of items) {
    const { compareAtPrice } = getCartProductDetails(item);
    subtotal += item.price * item.quantity;

    if (compareAtPrice && compareAtPrice > item.price) {
      discount += (compareAtPrice - item.price) * item.quantity;
    }
  }

  const roundedSubtotal = roundCurrency(subtotal);
  const roundedDiscount = roundCurrency(discount);

  return {
    itemCount: items.reduce((total, item) => total + item.quantity, 0),
    subtotal: roundedSubtotal,
    discount: roundedDiscount,
    total: roundCurrency(roundedSubtotal - roundedDiscount),
    currency: "SAR",
    hasDiscount: roundedDiscount > 0,
  };
}

export function formatCartCurrency(amount: number, currency = "SAR"): string {
  const rounded = roundCurrency(amount);

  return formatCurrency(rounded, "ar-SA-u-nu-latn", currency, {
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function formatCartNumber(value: number): string {
  return new Intl.NumberFormat("ar-SA-u-nu-latn").format(value);
}
