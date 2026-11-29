"use client";

import { cn } from "@/lib/utils";

export interface ShopPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function ShopPagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: ShopPaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label="ترقيم صفحات المتجر"
      className={cn("mt-10 flex items-center justify-center gap-2", className)}
    >
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="inline-flex h-10 items-center justify-center rounded-xl border border-sage/35 bg-white px-4 text-sm font-semibold text-forest transition-colors hover:bg-sage/15 disabled:pointer-events-none disabled:opacity-45"
      >
        السابق
      </button>

      <div className="flex items-center gap-1.5">
        {pages.map((page) => {
          const isActive = page === currentPage;

          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={isActive ? "page" : undefined}
              aria-label={`الصفحة ${page}`}
              className={cn(
                "inline-flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-sm font-semibold transition-colors",
                isActive
                  ? "bg-forest text-cream shadow-sm"
                  : "border border-sage/35 bg-white text-charcoal hover:bg-sage/15 hover:text-forest",
              )}
            >
              {page}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="inline-flex h-10 items-center justify-center rounded-xl border border-sage/35 bg-white px-4 text-sm font-semibold text-forest transition-colors hover:bg-sage/15 disabled:pointer-events-none disabled:opacity-45"
      >
        التالي
      </button>
    </nav>
  );
}
