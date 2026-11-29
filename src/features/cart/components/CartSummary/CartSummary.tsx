"use client";

import type { Ref } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { routes } from "@/config/routes";
import { formatCartCurrency, type CartTotals } from "../../utils";
import { ArrowLeftIcon } from "../CartIcons";

export interface CartSummaryProps {
  totals: CartTotals;
  checkoutRef?: Ref<HTMLDivElement>;
  disabled?: boolean;
  className?: string;
}

export function CartSummary({
  totals,
  checkoutRef,
  disabled = false,
  className,
}: CartSummaryProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <aside
      aria-label="ملخص الطلب"
      className={className}
    >
      <div className="rounded-3xl border border-forest/10 bg-white p-6 shadow-[0_18px_50px_-36px_rgba(36,75,60,0.45)] lg:sticky lg:top-24">
        <h2 className="text-xl font-bold text-forest">ملخص الطلب</h2>

        <dl className="mt-6 space-y-4 text-sm">
          <div className="flex items-start justify-between gap-4">
            <dt className="text-charcoal/60">المجموع الفرعي</dt>
            <dd className="font-semibold text-charcoal">
              {formatCartCurrency(totals.subtotal, totals.currency)}
            </dd>
          </div>

          {totals.hasDiscount ? (
            <div className="flex items-start justify-between gap-4">
              <dt className="text-charcoal/60">الخصم</dt>
              <dd className="font-semibold text-orange">
                - {formatCartCurrency(totals.discount, totals.currency)}
              </dd>
            </div>
          ) : null}

          <div className="flex items-start justify-between gap-4">
            <dt className="text-charcoal/60">الشحن</dt>
            <dd className="max-w-52 text-left text-xs font-medium leading-6 text-forest">
              يتم تحديد تكلفة الشحن في الخطوة التالية
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-forest/10 pt-5">
          <span className="font-bold text-forest">الإجمالي</span>
          <motion.span
            key={totals.total}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 4, color: "#E99A58" }
            }
            animate={{ opacity: 1, y: 0, color: "#244B3C" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
            aria-live="polite"
            className="text-2xl font-bold"
          >
            {formatCartCurrency(totals.total, totals.currency)}
          </motion.span>
        </div>

        <div ref={checkoutRef} className="mt-6">
          {disabled ? (
            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-2xl bg-forest/30 px-5 py-3.5 text-sm font-bold text-white"
            >
              إتمام الطلب
            </button>
          ) : (
            <Link
              href={routes.store.checkout}
              className="flex w-full items-center justify-center rounded-2xl bg-forest px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-forest/90"
            >
              إتمام الطلب
            </Link>
          )}
        </div>

        <Link
          href={routes.store.shop}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-forest/15 px-5 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
        >
          متابعة التسوق
          <ArrowLeftIcon className="h-4 w-4" />
        </Link>

        <p className="mt-5 text-center text-xs leading-6 text-charcoal/50">
          سيتم إكمال تفاصيل الشحن والدفع في الخطوة التالية.
        </p>
      </div>
    </aside>
  );
}
