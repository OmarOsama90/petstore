"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeftIcon, BagIcon } from "@/components/shared";
import { routes } from "@/config";

export interface CheckoutEmptyStateProps {
  className?: string;
}

export function CheckoutEmptyState({ className }: CheckoutEmptyStateProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="checkout-empty-title"
      className={`mx-auto max-w-xl py-14 text-center sm:py-20 ${className ?? ""}`}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-sage/20 text-forest"
      >
        <BagIcon className="h-12 w-12" />
      </motion.div>

      <motion.h2
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.36 }}
        id="checkout-empty-title"
        className="mt-7 text-2xl font-bold text-forest"
      >
        لا يمكن إتمام الطلب وسلتك فارغة
      </motion.h2>

      <motion.p
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.36, delay: 0.06 }}
        className="mx-auto mt-3 max-w-md text-sm leading-7 text-charcoal/60"
      >
        أضف منتجات إلى السلة أولاً، ثم عد إلى هنا لمراجعة البيانات والتفاصيل.
        لن يتم عرض ملخص طلب أو أي مبلغ قبل وجود منتجات.
      </motion.p>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.36, delay: 0.12 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        <Link
          href={routes.store.shop}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-forest px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-forest/90"
        >
          تصفح المنتجات
          <ArrowLeftIcon className="h-4 w-4" />
        </Link>
        <Link
          href={routes.store.cart}
          className="inline-flex items-center justify-center rounded-2xl border border-forest/15 px-6 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
        >
          العودة إلى السلة
        </Link>
      </motion.div>
    </section>
  );
}
