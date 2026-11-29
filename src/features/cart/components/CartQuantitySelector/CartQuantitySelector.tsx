"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { formatCartNumber } from "../../utils";
import { MinusIcon, PlusIcon } from "../CartIcons";

export interface CartQuantitySelectorProps {
  value: number;
  itemName: string;
  max?: number;
  soldOut?: boolean;
  onChange: (quantity: number) => void;
  onDecrementAtMinimum: () => void;
}

export function CartQuantitySelector({
  value,
  itemName,
  max,
  soldOut = false,
  onChange,
  onDecrementAtMinimum,
}: CartQuantitySelectorProps) {
  const controls = useAnimationControls();
  const prefersReducedMotion = useReducedMotion();
  const previousValue = useRef(value);

  useEffect(() => {
    if (previousValue.current === value) return;
    previousValue.current = value;

    if (prefersReducedMotion) return;

    void controls.start({
      scale: [1, 1.09, 1],
      transition: { duration: 0.26, ease: "easeOut" },
    });
  }, [value, controls, prefersReducedMotion]);

  const canIncrease = !soldOut && (max === undefined || value < max);
  const decreaseLabel =
    value <= 1 ? `إزالة ${itemName} من السلة` : `تقليل كمية ${itemName}`;

  function handleDecrease() {
    if (value <= 1) {
      onDecrementAtMinimum();
      return;
    }

    onChange(value - 1);
  }

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-forest/15 bg-cream p-1">
      <motion.button
        type="button"
        onClick={handleDecrease}
        aria-label={decreaseLabel}
        className="flex h-8 w-8 items-center justify-center rounded-full text-forest transition-colors hover:bg-forest hover:text-white"
      >
        <MinusIcon className="h-4 w-4" />
      </motion.button>

      <motion.span
        animate={controls}
        aria-live="off"
        className="min-w-8 text-center text-sm font-bold text-forest"
      >
        {formatCartNumber(value)}
      </motion.span>

      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={!canIncrease}
        aria-label={`زيادة كمية ${itemName}`}
        className="flex h-8 w-8 items-center justify-center rounded-full text-forest transition-colors hover:bg-forest hover:text-white disabled:cursor-not-allowed disabled:text-forest/25 disabled:hover:bg-transparent"
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
