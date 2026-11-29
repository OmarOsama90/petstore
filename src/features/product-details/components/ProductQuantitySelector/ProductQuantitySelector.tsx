"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ProductQuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  max?: number;
  className?: string;
}

export function ProductQuantitySelector({
  value,
  onChange,
  max,
  className,
}: ProductQuantitySelectorProps) {
  const inputId = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const previousValue = useRef(value);
  const controls = useAnimationControls();
  const prefersReducedMotion = useReducedMotion();

  const upperBound = typeof max === "number" && max > 0 ? max : Number.MAX_SAFE_INTEGER;

  useEffect(() => {
    if (previousValue.current === value) return;
    previousValue.current = value;
    if (!prefersReducedMotion) {
      void controls.start({ scale: [1, 1.045, 1] }, { duration: 0.18 });
    }
  }, [value, controls, prefersReducedMotion]);

  function clamp(next: number): number {
    return Math.min(upperBound, Math.max(1, next));
  }

  function commit(next: number) {
    const clamped = clamp(next);
    setDraft(String(clamped));
    onChange(clamped);
  }

  function handleInputChange(raw: string) {
    setDraft(raw);
    if (raw === "") return;
    const parsed = Number(raw);
    if (Number.isInteger(parsed) && parsed >= 1) commit(parsed);
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={inputId} className="text-sm font-bold text-charcoal">
        الكمية
      </label>
      <motion.div
        animate={controls}
        className="inline-flex h-12 w-fit items-center overflow-hidden rounded-2xl border border-sage/40 bg-white"
      >
        <button
          type="button"
          onClick={() => commit(value - 1)}
          disabled={value <= 1}
          aria-label="تقليل الكمية"
          className="inline-flex h-full w-12 items-center justify-center text-xl font-medium text-forest transition-colors duration-200 hover:bg-sage/15 active:scale-90 disabled:cursor-not-allowed disabled:text-charcoal/25 disabled:hover:bg-transparent"
        >
          −
        </button>
        <input
          id={inputId}
          type="number"
          inputMode="numeric"
          min={1}
          max={typeof max === "number" && max > 0 ? max : undefined}
          value={draft ?? String(value)}
          onChange={(event) => handleInputChange(event.target.value)}
          onBlur={() => setDraft(null)}
          className="h-full w-12 border-x border-sage/30 bg-transparent text-center text-sm font-bold text-charcoal [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <button
          type="button"
          onClick={() => commit(value + 1)}
          disabled={value >= upperBound}
          aria-label="زيادة الكمية"
          className="inline-flex h-full w-12 items-center justify-center text-xl font-medium text-forest transition-colors duration-200 hover:bg-sage/15 active:scale-90 disabled:cursor-not-allowed disabled:text-charcoal/25 disabled:hover:bg-transparent"
        >
          +
        </button>
      </motion.div>
      {typeof max === "number" && max > 0 ? (
        <span className="text-[11px] font-medium text-charcoal/50">الحد الأقصى: {max}</span>
      ) : null}
    </div>
  );
}
