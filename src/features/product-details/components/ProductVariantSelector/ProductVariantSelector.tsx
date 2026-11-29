"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import type { ProductVariant } from "@/features/home/data";

export interface ProductVariantSelectorProps {
  variants: readonly ProductVariant[];
  selectedVariantId: string | null;
  onSelect: (variantId: string) => void;
  className?: string;
}

export function ProductVariantSelector({
  variants,
  selectedVariantId,
  onSelect,
  className,
}: ProductVariantSelectorProps) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (variants.length === 0) return null;

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;

    if (event.key === "ArrowLeft") nextIndex = (index + 1) % variants.length;
    if (event.key === "ArrowRight") nextIndex = (index - 1 + variants.length) % variants.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = variants.length - 1;

    if (nextIndex === null) return;
    event.preventDefault();
    onSelect(variants[nextIndex].id);
    buttonRefs.current[nextIndex]?.focus();
  }

  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      <span className="text-sm font-bold text-charcoal">الخيار المتاح</span>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="اختر خيار المنتج">
        {variants.map((variant, index) => {
          const isSelected = variant.id === selectedVariantId;
          return (
            <button
              key={variant.id}
              ref={(node) => {
                buttonRefs.current[index] = node;
              }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(variant.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                "rounded-2xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.98]",
                isSelected
                  ? "border-forest bg-forest text-cream shadow-sm"
                  : "border-sage/40 bg-white/70 text-charcoal hover:border-forest hover:text-forest",
              )}
            >
              {variant.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
