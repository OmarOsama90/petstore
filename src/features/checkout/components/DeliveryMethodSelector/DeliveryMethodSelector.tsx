"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckIcon } from "@/components/shared";
import { formatCartCurrency } from "@/features/cart";
import type { CheckoutMethod } from "../../config/checkout-methods";
import { CheckoutSection } from "../CheckoutSection";
import { InfoIcon, TruckIcon } from "../CheckoutIcons";

export interface DeliveryMethodSelectorProps {
  methods?: readonly CheckoutMethod[];
  selectedId?: string;
  error?: string;
  index?: number;
  className?: string;
  onSelect?: (id: string) => void;
}

export function DeliveryMethodSelector({
  methods = [],
  selectedId,
  error,
  index = 2,
  className,
  onSelect,
}: DeliveryMethodSelectorProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <CheckoutSection
      id="checkout-deliveryMethod"
      index={index}
      title="طريقة الشحن"
      description="تظهر هنا فقط طرق الشحن المُعدّة فعلياً في المتجر."
      error={error}
      className={className}
    >
      {methods.length === 0 ? (
        <div className="flex items-start gap-3 rounded-2xl border border-dashed border-forest/20 bg-cream px-4 py-4">
          <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
          <div>
            <p className="text-sm font-bold text-forest">الشحن غير مُعدّ حالياً</p>
            <p className="mt-1 text-xs leading-6 text-charcoal/60">
              لا توجد طرق شحن متاحة. لن يتم احتساب تكلفة شحن أو إنشاء طلب قبل
              تفعيل إعدادات الشحن.
            </p>
          </div>
        </div>
      ) : (
        <div role="radiogroup" aria-label="طرق الشحن المتاحة" className="grid gap-3">
          {methods.map((method) => {
            const selected = method.id === selectedId;
            const unavailable = method.available === false;

            return (
              <button
                key={method.id}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-disabled={unavailable}
                disabled={unavailable || !onSelect}
                onClick={() => onSelect?.(method.id)}
                className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-4 text-start transition-all duration-200 ${
                  selected
                    ? "border-forest bg-sage/10 ring-2 ring-forest/10"
                    : "border-forest/15 bg-white hover:border-sage"
                } ${unavailable ? "cursor-not-allowed opacity-50" : ""}`}
              >
                <TruckIcon className="h-6 w-6 shrink-0 text-forest" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-forest">
                    {method.label}
                  </span>
                  <span className="mt-1 block text-xs leading-6 text-charcoal/60">
                    {method.description}
                  </span>
                  {method.fee !== undefined ? (
                    <span className="mt-1 block text-xs font-semibold text-charcoal">
                      {formatCartCurrency(method.fee)}
                    </span>
                  ) : null}
                </span>
                {selected ? (
                  <motion.span
                    initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest text-white"
                  >
                    <CheckIcon className="h-4 w-4" />
                  </motion.span>
                ) : null}
              </button>
            );
          })}
        </div>
      )}
    </CheckoutSection>
  );
}
