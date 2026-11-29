"use client";

import { useCallback, useEffect, useRef, type TouchEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeftIcon, CheckIcon, CloseIcon } from "@/components/shared";
import { ProductArtwork } from "@/features/home";
import { cn } from "@/lib/utils";
import type { ProductVisual } from "../../data";

export interface ProductImageLightboxProps {
  open: boolean;
  visuals: readonly ProductVisual[];
  index: number;
  productName: string;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  className?: string;
}

export function ProductImageLightbox({
  open,
  visuals,
  index,
  productName,
  onClose,
  onIndexChange,
  className,
}: ProductImageLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const move = useCallback(
    (offset: number) => {
      if (visuals.length === 0) return;
      onIndexChange((index + offset + visuals.length) % visuals.length);
    },
    [index, onIndexChange, visuals.length],
  );

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        move(1);
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        move(-1);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, move, onClose]);

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;
    const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) move(delta < 0 ? 1 : -1);
  }

  const visual = visuals[index];
  const duration = prefersReducedMotion ? 0 : 0.28;

  return (
    <AnimatePresence>
      {open && visual ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration }}
          className={cn(
            "fixed inset-0 z-[100] flex items-center justify-center p-4",
            className,
          )}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration }}
            onClick={onClose}
            aria-hidden="true"
            className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`عارض صور ${productName}`}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative z-10 flex h-full max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-sage/25 px-4 py-3 sm:px-6">
              <p className="truncate text-sm font-semibold text-forest">{productName}</p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="إغلاق عارض الصور"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-charcoal transition-colors duration-300 hover:bg-sage/20 hover:text-forest"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative min-h-0 flex-1 bg-sage/10"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={visual.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
                  className="absolute inset-0 grid place-items-center p-5 sm:p-8"
                >
                  {visual.src ? (
                    <Image
                      src={visual.src}
                      alt={visual.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 90vw"
                      className="object-contain"
                    />
                  ) : (
                    <div className="aspect-square h-full max-h-[70vh] w-auto max-w-full">
                      <ProductArtwork kind={visual.artwork} />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {visuals.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => move(-1)}
                    aria-label="الصورة السابقة"
                    className="absolute start-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/95 text-forest shadow-md transition-transform duration-200 hover:scale-105 active:scale-95"
                  >
                    <ArrowLeftIcon className="h-5 w-5 rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(1)}
                    aria-label="الصورة التالية"
                    className="absolute end-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/95 text-forest shadow-md transition-transform duration-200 hover:scale-105 active:scale-95"
                  >
                    <ArrowLeftIcon className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-sage/25 px-4 py-3 sm:px-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal/60">
                <CheckIcon className="h-4 w-4 text-forest" />
                اسحب أو استخدم الأسهم للتصفح
              </span>
              <span className="rounded-full bg-sage/20 px-3 py-1 text-xs font-bold text-forest">
                {index + 1} / {visuals.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
