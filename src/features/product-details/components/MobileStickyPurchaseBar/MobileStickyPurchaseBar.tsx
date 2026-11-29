"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ProductPrice } from "@/components/shared";
import type { MockProduct } from "@/features/home/data";
import { cn } from "@/lib/utils";
import type { ProductActionsStatus } from "../ProductActions";
import { ProductActions } from "../ProductActions";

export interface MobileStickyPurchaseBarProps {
  visible: boolean;
  product: MockProduct;
  price: number;
  compareAtPrice?: number;
  available: boolean;
  status: ProductActionsStatus;
  onAddToCart: () => void;
  className?: string;
}

export function MobileStickyPurchaseBar({
  visible,
  product,
  price,
  compareAtPrice,
  available,
  status,
  onAddToCart,
  className,
}: MobileStickyPurchaseBarProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.26,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={cn(
            "fixed inset-x-0 bottom-0 z-40 border-t border-sage/30 bg-cream/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_rgba(36,75,60,0.08)] backdrop-blur-md lg:hidden",
            className,
          )}
        >
          <div className="mx-auto flex w-full max-w-7xl items-center gap-4">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-charcoal/70">{product.name}</p>
              <ProductPrice
                price={price}
                compareAtPrice={compareAtPrice}
                currency={product.currency}
                className="text-sm"
              />
            </div>
            <div className="w-40 shrink-0">
              <ProductActions
                status={status}
                available={available}
                onAddToCart={onAddToCart}
                compact
                announce={false}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
