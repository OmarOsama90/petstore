"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { CartItem } from "@/types";
import { CloseIcon } from "../CartIcons";

export interface CartUndoEntry {
  id: string;
  item: CartItem;
}

export interface CartUndoToastProps {
  entries: readonly CartUndoEntry[];
  onUndo: (entry: CartUndoEntry) => void;
  onDismiss: (id: string) => void;
}

export function CartUndoToast({
  entries,
  onUndo,
  onDismiss,
}: CartUndoToastProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-24 z-[70] flex flex-col items-stretch gap-2 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-96">
      <AnimatePresence initial={false}>
        {entries.map((entry) => (
          <motion.div
            key={entry.id}
            role="status"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-forest/10 bg-forest px-4 py-3 text-white shadow-xl"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                تمت إزالة {entry.item.name}
              </p>
              {entry.item.variantLabel ? (
                <p className="mt-0.5 truncate text-xs text-white/60">
                  {entry.item.variantLabel}
                </p>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => onUndo(entry)}
              className="shrink-0 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-forest transition-colors hover:bg-sage"
            >
              تراجع
            </button>

            <button
              type="button"
              onClick={() => onDismiss(entry.id)}
              aria-label="إغلاق الإشعار"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
