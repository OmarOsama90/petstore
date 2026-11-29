"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { routes } from "@/config/routes";
import { ArrowLeftIcon, ShoppingBagIcon } from "../CartIcons";

export interface CartEmptyStateProps {
  className?: string;
}

export function CartEmptyState({ className }: CartEmptyStateProps) {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay: number) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.42,
      delay: prefersReducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  });

  return (
    <section
      aria-labelledby="cart-empty-title"
      className={`mx-auto max-w-xl py-14 text-center sm:py-20 ${className ?? ""}`}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-sage/20 text-forest"
      >
        <ShoppingBagIcon className="h-12 w-12" />
        <span className="absolute -left-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-orange text-xs font-bold text-white">
          0
        </span>
      </motion.div>

      <motion.h2
        {...reveal(0.08)}
        id="cart-empty-title"
        className="mt-7 text-2xl font-bold text-forest"
      >
        سلتك فارغة حالياً
      </motion.h2>

      <motion.p
        {...reveal(0.14)}
        className="mx-auto mt-3 max-w-md text-sm leading-7 text-charcoal/60"
      >
        لم تقم بإضافة أي منتج بعد. تصفح منتجاتنا واختر ما يناسب أليفك، ثم عد إلى
        السلة لمراجعة طلبك.
      </motion.p>

      <motion.div {...reveal(0.2)} className="mt-8">
        <Link
          href={routes.store.shop}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-forest px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-forest/90"
        >
          تصفح المنتجات
          <ArrowLeftIcon className="h-4 w-4" />
        </Link>
      </motion.div>
    </section>
  );
}
