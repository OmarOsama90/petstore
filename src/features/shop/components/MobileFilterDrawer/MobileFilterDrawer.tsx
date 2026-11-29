"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CloseIcon } from "@/components/shared";

export interface MobileFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  matchingCount: number;
  children: ReactNode;
}

export function MobileFilterDrawer({
  open,
  onClose,
  matchingCount,
  children,
}: MobileFilterDrawerProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const duration = prefersReducedMotion ? 0 : 0.28;

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="تصفية المنتجات"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { y: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: "100%" }}
            transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[85vh] w-full flex-col rounded-t-3xl border-t border-sage/30 bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-sage/25 px-5 py-4">
              <span className="text-base font-bold text-forest">تصفية المنتجات</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق التصفية"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-charcoal shadow-sm transition-colors hover:bg-sage/20 hover:text-forest"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">{children}</div>

            <div className="border-t border-sage/25 bg-white/90 p-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-forest px-5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-forest/90"
              >
                عرض النتائج ({matchingCount})
              </button>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
