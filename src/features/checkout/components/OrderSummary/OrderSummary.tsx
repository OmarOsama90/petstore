"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ImageSlot, PawIcon } from "@/components/shared";
import {
  formatCartCurrency,
  formatCartNumber,
  getCartLineTotal,
  getCartProductDetails,
  type CartLine,
  type CartTotals,
} from "@/features/cart";
import { ProductArtwork } from "@/features/home/components/BestSellersSection";
import { ChevronDownIcon } from "../CheckoutIcons";

export interface OrderSummaryProps {
  items: readonly CartLine[];
  totals: CartTotals;
  index?: number;
  className?: string;
}

function SummaryLine({ item }: { item: CartLine }) {
  const details = getCartProductDetails(item);
  const unavailable = !details.exists || details.available === false;
  const currency = item.currency ?? "SAR";
  const fallback = details.artwork ? (
    <ProductArtwork kind={details.artwork} />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-cream text-sage">
      <PawIcon className="h-8 w-8" />
    </div>
  );

  return (
    <div className="flex gap-3 border-b border-forest/10 py-3 last:border-b-0">
      <Link
        href={details.productHref}
        aria-label={`عرض ${details.productName}`}
        className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-forest/10 bg-cream"
      >
        <ImageSlot
          src={details.imageSrc}
          alt={details.productName}
          fallback={fallback}
          className="h-full w-full"
          sizes="64px"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <Link
          href={details.productHref}
          className="block truncate text-sm font-bold text-forest hover:underline"
        >
          {details.productName}
        </Link>

        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-charcoal/50">
          {details.variantLabel ? (
            <span className="rounded-full bg-sage/20 px-2 py-0.5 font-medium text-forest">
              {details.variantLabel}
            </span>
          ) : null}
          <span>الكمية: {formatCartNumber(item.quantity)}</span>
        </div>

        <div className="mt-2 flex items-end justify-between gap-3">
          <span className="text-xs text-charcoal/50">
            {formatCartCurrency(item.price, currency)} / وحدة
          </span>
          <span className="text-sm font-bold text-forest">
            {formatCartCurrency(getCartLineTotal(item), currency)}
          </span>
        </div>

        {unavailable ? (
          <p className="mt-1 text-xs font-medium text-orange">
            هذا المنتج لم يعد متاحاً.
          </p>
        ) : null}
      </div>
    </div>
  );
}

interface SummaryContentProps {
  items: readonly CartLine[];
  totals: CartTotals;
  collapsedOnMobile: boolean;
}

function SummaryContent({ items, totals, collapsedOnMobile }: SummaryContentProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={collapsedOnMobile ? "px-4 pb-5 pt-1 sm:px-5" : ""}>
      <div className="max-h-96 overflow-y-auto pe-1">
        {items.map((item) => (
          <SummaryLine key={item.key} item={item} />
        ))}
      </div>

      <dl className="mt-5 space-y-3 border-t border-forest/10 pt-5 text-sm">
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
            لم يتم تحديد تكلفة الشحن بعد
          </dd>
        </div>
      </dl>

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-forest/10 pt-5">
        <span className="font-bold text-forest">الإجمالي</span>
        <motion.span
          key={totals.total}
          initial={
            prefersReducedMotion ? false : { opacity: 0, y: 4, color: "#E99A58" }
          }
          animate={{ opacity: 1, y: 0, color: "#244B3C" }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
          aria-live="polite"
          className="text-xl font-bold"
        >
          {formatCartCurrency(totals.total, totals.currency)}
        </motion.span>
      </div>

      <p className="mt-4 text-center text-xs leading-6 text-charcoal/50">
        قد يتغير الإجمالي بعد تفعيل الشحن واختيار طريقة الدفع.
      </p>
    </div>
  );
}

export function OrderSummary({
  items,
  totals,
  index = 5,
  className,
}: OrderSummaryProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.aside
      aria-label="ملخص الطلب"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.42,
        delay: prefersReducedMotion ? 0 : Math.min(index, 6) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      <div className="hidden rounded-3xl border border-forest/10 bg-white p-6 shadow-[0_18px_50px_-36px_rgba(36,75,60,0.45)] lg:sticky lg:top-24 lg:block">
        <h2 className="text-xl font-bold text-forest">ملخص الطلب</h2>
        <SummaryContent items={items} totals={totals} collapsedOnMobile={false} />
      </div>

      <div className="overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-[0_18px_50px_-36px_rgba(36,75,60,0.45)] lg:hidden">
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="checkout-mobile-order-summary"
          onClick={() => setMobileOpen((open) => !open)}
          className="flex w-full items-center justify-between gap-3 px-5 py-4 text-start"
        >
          <span>
            <span className="block text-sm font-bold text-forest">
              ملخص الطلب
            </span>
            <span className="mt-1 block text-xs text-charcoal/50">
              {formatCartNumber(totals.itemCount)} منتج
            </span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-sm font-bold text-forest">
              {formatCartCurrency(totals.total, totals.currency)}
            </span>
            <ChevronDownIcon
              className={`h-4 w-4 text-forest transition-transform duration-200 ${
                mobileOpen ? "rotate-180" : ""
              }`}
            />
          </span>
        </button>

        <AnimatePresence initial={false}>
          {mobileOpen ? (
            <motion.div
              id="checkout-mobile-order-summary"
              initial={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
              className="overflow-hidden"
            >
              <SummaryContent items={items} totals={totals} collapsedOnMobile />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
