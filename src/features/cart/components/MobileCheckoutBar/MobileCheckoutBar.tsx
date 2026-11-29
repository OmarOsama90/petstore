"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { routes } from "@/config/routes";
import { formatCartCurrency, type CartTotals } from "../../utils";

export interface MobileCheckoutBarProps {
  totals: CartTotals;
  visible: boolean;
}

export function MobileCheckoutBar({
  totals,
  visible,
}: MobileCheckoutBarProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/10 bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_40px_-24px_rgba(36,75,60,0.5)] backdrop-blur lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div>
              <p className="text-xs text-charcoal/50">الإجمالي</p>
              <p className="text-lg font-bold text-forest">
                {formatCartCurrency(totals.total, totals.currency)}
              </p>
            </div>

            <Link
              href={routes.store.checkout}
              className="rounded-2xl bg-forest px-6 py-3 text-sm font-bold text-white"
            >
              إتمام الطلب
            </Link>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
