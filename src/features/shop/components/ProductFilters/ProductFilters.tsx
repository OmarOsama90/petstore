"use client";

import { useId } from "react";
import type { MockCategory } from "@/features/home/data";
import { cn } from "@/lib/utils";
import type { ShopCategoryFilter } from "../../utils/filter-products";

export interface ProductFiltersProps {
  categories: readonly MockCategory[];
  categoryCounts: Record<string, number>;
  totalCount: number;
  selectedCategory: ShopCategoryFilter;
  onCategoryChange: (category: ShopCategoryFilter) => void;
  minPrice: string;
  maxPrice: string;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
  priceBounds: { min: number; max: number };
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  className?: string;
}

export function ProductFilters({
  categories,
  categoryCounts,
  totalCount,
  selectedCategory,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  priceBounds,
  hasActiveFilters,
  onClearFilters,
  className,
}: ProductFiltersProps) {
  const minId = useId();
  const maxId = useId();

  function sanitizePrice(raw: string): string {
    if (raw === "") return "";
    const num = Number(raw);
    if (!Number.isFinite(num) || num < 0) return "";
    return raw;
  }

  return (
    <aside
      aria-label="تصفية المنتجات"
      className={cn(
        "flex flex-col gap-6 rounded-3xl border border-sage/25 bg-cream/70 p-5",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-sage/20 pb-3.5">
        <h2 className="text-base font-bold text-forest">تصفية النتائج</h2>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-xs font-semibold text-orange transition-colors hover:text-forest"
          >
            إعادة تعيين
          </button>
        ) : null}
      </div>

      <div>
        <h3 className="text-sm font-bold text-charcoal">الفئات</h3>
        <ul className="mt-3 flex flex-col gap-1.5" role="list">
          <li>
            <button
              type="button"
              onClick={() => onCategoryChange("all")}
              aria-pressed={selectedCategory === "all"}
              className={cn(
                "flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200",
                selectedCategory === "all"
                  ? "bg-forest text-cream shadow-sm"
                  : "bg-white/75 text-charcoal hover:bg-white hover:text-forest",
              )}
            >
              <span>جميع الفئات</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs font-semibold",
                  selectedCategory === "all"
                    ? "bg-white/20 text-cream"
                    : "bg-sage/20 text-forest",
                )}
              >
                {totalCount}
              </span>
            </button>
          </li>

          {categories.map((category) => {
            const isSelected = selectedCategory === category.id;
            const count = categoryCounts[category.id] ?? 0;

            return (
              <li key={category.id}>
                <button
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200",
                    isSelected
                      ? "bg-forest text-cream shadow-sm"
                      : "bg-white/75 text-charcoal hover:bg-white hover:text-forest",
                  )}
                >
                  <span>{category.name}</span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-semibold",
                      isSelected
                        ? "bg-white/20 text-cream"
                        : "bg-sage/20 text-forest",
                    )}
                  >
                    {count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-sage/20 pt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-charcoal">نطاق السعر (ر.س)</h3>
          <span className="text-[11px] font-medium text-charcoal/55">
            {priceBounds.min} – {priceBounds.max} ر.س
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor={minId} className="mb-1 block text-xs font-medium text-charcoal/70">
              الحد الأدنى
            </label>
            <input
              id={minId}
              type="number"
              min={0}
              inputMode="numeric"
              value={minPrice}
              onChange={(event) => onMinPriceChange(sanitizePrice(event.target.value))}
              placeholder={String(priceBounds.min)}
              className="h-10 w-full rounded-xl border border-sage/35 bg-white px-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest"
            />
          </div>

          <div>
            <label htmlFor={maxId} className="mb-1 block text-xs font-medium text-charcoal/70">
              الحد الأقصى
            </label>
            <input
              id={maxId}
              type="number"
              min={0}
              inputMode="numeric"
              value={maxPrice}
              onChange={(event) => onMaxPriceChange(sanitizePrice(event.target.value))}
              placeholder={String(priceBounds.max)}
              className="h-10 w-full rounded-xl border border-sage/35 bg-white px-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
