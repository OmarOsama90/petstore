"use client";

import { useId } from "react";
import { CloseIcon, SearchIcon } from "@/components/shared";
import { cn } from "@/lib/utils";
import type { ShopSortOption } from "../../utils/filter-products";
import { ProductSort } from "../ProductSort";

export interface ShopToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  sort: ShopSortOption;
  onSortChange: (value: ShopSortOption) => void;
  matchingCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  activeFilterCount: number;
  onClearFilters: () => void;
  onOpenMobileFilters: () => void;
  className?: string;
}

export function ShopToolbar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  matchingCount,
  totalCount,
  hasActiveFilters,
  activeFilterCount,
  onClearFilters,
  onOpenMobileFilters,
  className,
}: ShopToolbarProps) {
  const searchInputId = useId();

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-3xl border border-sage/25 bg-cream/70 p-3.5 sm:p-4",
        className,
      )}
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <label htmlFor={searchInputId} className="sr-only">
            ابحث عن منتج
          </label>
          <SearchIcon className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/60" />
          <input
            id={searchInputId}
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="ابحث باسم المنتج..."
            className="h-11 w-full rounded-2xl border border-sage/35 bg-white pe-10 ps-10 text-sm text-charcoal shadow-sm placeholder:text-charcoal/45 transition-colors hover:border-forest/40 focus:border-forest"
          />
          {search ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="مسح البحث"
              className="absolute end-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-charcoal/55 transition-colors hover:bg-sage/20 hover:text-forest"
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMobileFilters}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-sage/35 bg-white px-4 text-sm font-semibold text-forest shadow-sm transition-colors hover:border-forest/40 hover:bg-sage/10 lg:hidden"
          >
            <span>تصفية</span>
            {activeFilterCount > 0 ? (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-orange px-1.5 text-[11px] font-bold text-white">
                {activeFilterCount}
              </span>
            ) : null}
          </button>

          <ProductSort value={sort} onChange={onSortChange} className="flex-1 sm:flex-initial" />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sage/20 pt-3 text-xs sm:text-sm">
        <p className="font-medium text-charcoal/70" aria-live="polite">
          عرض <span className="font-bold text-forest">{matchingCount}</span> من أصل{" "}
          <span className="font-semibold text-charcoal">{totalCount}</span> منتج
        </p>

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-forest ring-1 ring-sage/35 transition-colors hover:bg-forest hover:text-cream"
          >
            <CloseIcon className="h-3.5 w-3.5" />
            مسح الفلاتر
          </button>
        ) : null}
      </div>
    </div>
  );
}
