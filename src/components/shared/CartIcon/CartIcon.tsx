"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { routes } from "@/config";
import { cn } from "@/lib/utils";
import { BagIcon } from "../Icons";

export interface CartIconProps {
  itemCount?: number;
  className?: string;
}

export function CartIcon({ itemCount = 0, className }: CartIconProps) {
  const prefersReducedMotion = useReducedMotion();
  const itemLabel = itemCount === 1 ? "عنصر" : "عناصر";

  return (
    <Link
      href={routes.store.cart}
      aria-label={`سلة التسوق، ${itemCount} ${itemLabel}`}
      className={cn(
        "group relative inline-flex h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors duration-300 hover:bg-sage/20 hover:text-forest",
        className,
      )}
    >
      <BagIcon className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-6 group-active:scale-90" />
      {itemCount > 0 ? (
        <motion.span
          key={itemCount}
          initial={prefersReducedMotion ? false : { scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 520, damping: 18 }
          }
          className="absolute -start-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-orange px-1 text-[10px] font-bold text-white shadow-sm"
        >
          {itemCount}
        </motion.span>
      ) : null}
    </Link>
  );
}
