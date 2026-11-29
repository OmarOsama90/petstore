"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { CartLine } from "@/features/cart";
import { formatCartNumber } from "../../utils";
import { CartItem } from "../CartItem";

export interface CartItemListProps {
  items: readonly CartLine[];
  itemCount: number;
  onQuantityChange: (key: string, quantity: number) => void;
  onRemove: (item: CartLine) => void;
  className?: string;
}

export function CartItemList({
  items,
  itemCount,
  onQuantityChange,
  onRemove,
  className,
}: CartItemListProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      aria-label="منتجات السلة"
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-forest">منتجات السلة</h2>
        <span className="text-sm text-charcoal/60">
          {formatCartNumber(itemCount)} {itemCount === 1 ? "منتج" : "منتجات"}
        </span>
      </div>

      <div className="rounded-3xl border border-forest/10 bg-white px-5 shadow-[0_18px_50px_-36px_rgba(36,75,60,0.45)] sm:px-6">
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((item) => (
            <motion.div
              key={item.key}
              layout
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: -24, height: 0 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden border-b border-forest/10 last:border-b-0"
            >
              <CartItem
                item={item}
                onQuantityChange={onQuantityChange}
                onRemove={onRemove}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
