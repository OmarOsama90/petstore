"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Container } from "@/components/shared";
import { getCartItemKey, useCart, type CartLine } from "@/features/cart";
import type { CartItem } from "@/types";
import {
  calculateCartTotals,
  formatCartNumber,
  getCartProductDetails,
} from "../../utils";
import { CartEmptyState } from "../CartEmptyState";
import { CartHeader } from "../CartHeader";
import { CartItemList } from "../CartItemList";
import { CartLoadingState } from "../CartLoadingState";
import { CartSummary } from "../CartSummary";
import { CartUndoToast, type CartUndoEntry } from "../CartUndoToast";
import { MobileCheckoutBar } from "../MobileCheckoutBar";

function toCartItem(line: CartLine): CartItem {
  return {
    productId: line.productId,
    name: line.name,
    slug: line.slug,
    price: line.price,
    quantity: line.quantity,
    imageUrl: line.imageUrl,
    variantId: line.variantId,
    variantLabel: line.variantLabel,
    sku: line.sku,
    currency: line.currency,
  };
}

export function CartExperience() {
  const {
    items,
    itemCount,
    isHydrated,
    updateQuantity,
    removeItem,
    restoreItem,
  } = useCart();

  const [undoEntries, setUndoEntries] = useState<CartUndoEntry[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const [showStickyCheckout, setShowStickyCheckout] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<Map<string, number>>(new Map());
  const undoIdRef = useRef(0);

  const totals = useMemo(() => calculateCartTotals(items), [items]);

  const dismissUndo = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }

    setUndoEntries((entries) => entries.filter((entry) => entry.id !== id));
  }, []);

  const handleRemove = useCallback(
    (line: CartLine) => {
      const item = toCartItem(line);
      const key = getCartItemKey(item);
      const id = `undo-${++undoIdRef.current}`;

      removeItem(line.key);
      setUndoEntries((entries) =>
        [
          ...entries.filter((entry) => getCartItemKey(entry.item) !== key),
          { id, item },
        ].slice(-3),
      );
      setAnnouncement(`تمت إزالة ${item.name} من السلة`);

      const timer = window.setTimeout(() => dismissUndo(id), 6000);
      timersRef.current.set(id, timer);
    },
    [dismissUndo, removeItem],
  );

  const handleUndo = useCallback(
    (entry: CartUndoEntry) => {
      restoreItem(entry.item);
      dismissUndo(entry.id);
      setAnnouncement(`تمت إعادة ${entry.item.name} إلى السلة`);
    },
    [dismissUndo, restoreItem],
  );

  const handleQuantityChange = useCallback(
    (key: string, quantity: number) => {
      const line = items.find((item) => item.key === key);
      if (!line) return;

      const { maxQuantity } = getCartProductDetails(line);
      const nextQuantity =
        maxQuantity !== undefined ? Math.min(quantity, maxQuantity) : quantity;

      if (nextQuantity < 1) {
        handleRemove(line);
        return;
      }

      if (nextQuantity === line.quantity) return;

      updateQuantity(key, nextQuantity);
      setAnnouncement(
        `تم تحديث كمية ${line.name} إلى ${formatCartNumber(nextQuantity)}`,
      );
    },
    [handleRemove, items, updateQuantity],
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) {
        window.clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    for (const line of items) {
      const { maxQuantity } = getCartProductDetails(line);
      if (maxQuantity !== undefined && line.quantity > maxQuantity) {
        updateQuantity(line.key, maxQuantity);
      }
    }
  }, [isHydrated, items, updateQuantity]);

  useEffect(() => {
    const target = summaryRef.current;
    if (
      !isHydrated ||
      items.length === 0 ||
      !target ||
      typeof IntersectionObserver === "undefined"
    ) {
      setShowStickyCheckout(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyCheckout(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [isHydrated, items.length]);

  if (!isHydrated) return <CartLoadingState />;

  return (
    <>
      <CartHeader itemCount={itemCount} />

      <Container className={items.length === 0 ? "pb-16" : "pb-28 lg:pb-16"}>
        {items.length === 0 ? (
          <CartEmptyState />
        ) : (
          <div className="grid gap-8 pt-8 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-10">
            <CartItemList
              items={items}
              itemCount={itemCount}
              onQuantityChange={handleQuantityChange}
              onRemove={handleRemove}
            />
            <CartSummary totals={totals} checkoutRef={summaryRef} />
          </div>
        )}
      </Container>

      <MobileCheckoutBar
        totals={totals}
        visible={showStickyCheckout && items.length > 0}
      />

      <CartUndoToast
        entries={undoEntries}
        onUndo={handleUndo}
        onDismiss={dismissUndo}
      />

      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </>
  );
}
