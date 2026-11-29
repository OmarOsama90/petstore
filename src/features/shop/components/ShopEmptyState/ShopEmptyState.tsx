"use client";

import { SearchIcon } from "@/components/shared";
import { cn } from "@/lib/utils";

export interface ShopEmptyStateProps {
  onResetFilters: () => void;
  className?: string;
}

export function ShopEmptyState({ onResetFilters, className }: ShopEmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-3xl border border-sage/25 bg-cream/70 px-6 py-16 text-center sm:py-20",
        className,
      )}
    >
      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-sage/20 text-forest">
        <SearchIcon className="h-7 w-7" />
      </div>

      <h2 className="mt-5 text-lg font-bold text-forest sm:text-xl">
        لم نجد منتجات مطابقة لبحثك
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal/65 sm:text-base">
        جرّب تعديل كلمات البحث أو تغيير الفئة ونطاق السعر لاستكشاف جميع المنتجات المتاحة.
      </p>

      <button
        type="button"
        onClick={onResetFilters}
        className="mt-6 inline-flex h-11 items-center justify-center rounded-2xl bg-forest px-6 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-forest/90"
      >
        مسح جميع الفلاتر
      </button>
    </div>
  );
}
