"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";
import type { ShopSortOption } from "../../utils/filter-products";

export interface ProductSortProps {
  value: ShopSortOption;
  onChange: (value: ShopSortOption) => void;
  className?: string;
}

const SORT_OPTIONS: ReadonlyArray<{ value: ShopSortOption; label: string }> = [
  { value: "featured", label: "الترتيب: المختار" },
  { value: "price-asc", label: "السعر: من الأقل إلى الأعلى" },
  { value: "price-desc", label: "السعر: من الأعلى إلى الأقل" },
];

export function ProductSort({ value, onChange, className }: ProductSortProps) {
  const selectId = useId();

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <label htmlFor={selectId} className="sr-only">
        ترتيب المنتجات
      </label>
      <select
        id={selectId}
        value={value}
        onChange={(event) => onChange(event.target.value as ShopSortOption)}
        className="h-11 w-full rounded-2xl border border-sage/35 bg-white px-3.5 text-sm font-medium text-charcoal shadow-sm transition-colors hover:border-forest/40 focus:border-forest sm:w-auto sm:min-w-[210px]"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
