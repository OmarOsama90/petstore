"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BagIcon, CheckIcon } from "@/components/shared";
import { cn } from "@/lib/utils";

export type ProductActionsStatus = "idle" | "adding" | "added" | "error";

export interface ProductActionsProps {
  status: ProductActionsStatus;
  available: boolean;
  onAddToCart: () => void;
  errorMessage?: string;
  compact?: boolean;
  announce?: boolean;
  className?: string;
}

export function ProductActions({
  status,
  available,
  onAddToCart,
  errorMessage,
  compact = false,
  announce = true,
  className,
}: ProductActionsProps) {
  const prefersReducedMotion = useReducedMotion();
  const isSuccess = status === "added";
  const isBusy = status === "adding";

  const label = !available
    ? "غير متوفر حالياً"
    : isSuccess
      ? "تمت الإضافة للسلة"
      : isBusy
        ? "جارٍ الإضافة..."
        : "أضف إلى السلة";

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <button
        type="button"
        onClick={onAddToCart}
        disabled={!available || isSuccess || isBusy}
        aria-label={label}
        className={cn(
          "inline-flex w-full items-center justify-center gap-2 rounded-2xl font-bold text-cream shadow-lg shadow-forest/15 transition-all duration-300 hover:shadow-xl hover:shadow-forest/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:hover:shadow-lg",
          compact ? "h-12 text-sm" : "h-14 text-base",
          isSuccess ? "bg-sage text-forest" : "bg-forest hover:bg-forest/90",
          !available && "bg-charcoal/40 text-cream",
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={label}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            className="inline-flex items-center gap-2"
          >
            {isSuccess ? <CheckIcon className="h-5 w-5" /> : <BagIcon className="h-5 w-5" />}
            {label}
          </motion.span>
        </AnimatePresence>
      </button>

      {announce ? (
        <p aria-live="polite" className="min-h-5 text-xs font-medium">
          {isSuccess ? (
            <span className="text-forest">تمت إضافة المنتج إلى سلة التسوق.</span>
          ) : status === "error" ? (
            <span className="text-red-700" role="alert">
              {errorMessage ?? "تعذرت إضافة المنتج إلى السلة. حاول مرة أخرى."}
            </span>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}
