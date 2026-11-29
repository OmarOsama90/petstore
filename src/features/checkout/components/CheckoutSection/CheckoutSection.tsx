"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { formatCartNumber } from "@/features/cart";

export interface CheckoutSectionProps {
  id?: string;
  title: string;
  description?: string;
  index: number;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function CheckoutSection({
  id,
  title,
  description,
  index,
  error,
  children,
  className,
}: CheckoutSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const titleId = `${id ?? `checkout-section-${index}`}-title`;

  return (
    <motion.section
      id={id}
      tabIndex={id ? -1 : undefined}
      aria-labelledby={titleId}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.42,
        delay: prefersReducedMotion ? 0 : Math.min(index, 6) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`rounded-3xl border bg-white p-5 shadow-[0_18px_50px_-36px_rgba(36,75,60,0.45)] sm:p-6 ${
        error ? "border-orange/50" : "border-forest/10"
      } ${className ?? ""}`}
    >
      <div className="mb-5 flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage/20 text-sm font-bold text-forest">
          {formatCartNumber(index + 1)}
        </span>
        <div className="min-w-0">
          <h2 id={titleId} className="text-lg font-bold text-forest sm:text-xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-1 text-xs leading-6 text-charcoal/55 sm:text-sm">
              {description}
            </p>
          ) : null}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {error ? (
          <motion.div
            role="alert"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
            className="mb-5 rounded-2xl border border-orange/30 bg-orange/10 px-4 py-3 text-xs font-medium leading-6 text-forest"
          >
            {error}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {children}
    </motion.section>
  );
}
