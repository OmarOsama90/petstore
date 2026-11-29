"use client";

import { useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Container } from "@/components/shared";
import { categories } from "@/features/home/data";
import { useDebounce } from "@/hooks";
import { shopProducts } from "../../data/shop-products";
import {
  countActiveFilterControls,
  DEFAULT_SHOP_FILTERS,
  filterAndSortProducts,
  getPriceBounds,
  hasActiveShopFilters,
  paginateProducts,
  SHOP_PAGE_SIZE,
  type ShopCategoryFilter,
  type ShopFilterState,
  type ShopSortOption,
} from "../../utils/filter-products";
import { MobileFilterDrawer } from "../MobileFilterDrawer";
import { ProductFilters } from "../ProductFilters";
import { ProductGrid } from "../ProductGrid";
import { ShopEmptyState } from "../ShopEmptyState";
import { ShopHeader } from "../ShopHeader";
import { ShopPagination } from "../ShopPagination";
import { ShopToolbar } from "../ShopToolbar";

export function ShopCatalog() {
  const [filters, setFilters] = useState<ShopFilterState>(DEFAULT_SHOP_FILTERS);
  const [page, setPage] = useState(1);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const catalogTopRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const debouncedSearch = useDebounce(filters.search, 180);

  const priceBounds = useMemo(() => getPriceBounds(shopProducts), []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const product of shopProducts) {
      counts[product.categoryId] = (counts[product.categoryId] ?? 0) + 1;
    }
    return counts;
  }, []);

  const effectiveFilters = useMemo<ShopFilterState>(
    () => ({
      ...filters,
      search: debouncedSearch,
    }),
    [filters, debouncedSearch],
  );

  const filteredProducts = useMemo(
    () => filterAndSortProducts(shopProducts, effectiveFilters),
    [effectiveFilters],
  );

  const paginated = useMemo(
    () => paginateProducts(filteredProducts, page, SHOP_PAGE_SIZE),
    [filteredProducts, page],
  );

  const filtersActive = hasActiveShopFilters(filters);
  const activeFilterCount = countActiveFilterControls(filters);

  function updateSearch(search: string) {
    setFilters((prev) => ({ ...prev, search }));
    setPage(1);
  }

  function updateCategory(category: ShopCategoryFilter) {
    setFilters((prev) => ({ ...prev, category }));
    setPage(1);
  }

  function updateMinPrice(minPrice: string) {
    setFilters((prev) => ({ ...prev, minPrice }));
    setPage(1);
  }

  function updateMaxPrice(maxPrice: string) {
    setFilters((prev) => ({ ...prev, maxPrice }));
    setPage(1);
  }

  function updateSort(sort: ShopSortOption) {
    setFilters((prev) => ({ ...prev, sort }));
    setPage(1);
  }

  function clearAllFilters() {
    setFilters(DEFAULT_SHOP_FILTERS);
    setPage(1);
  }

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    catalogTopRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  const filterPanel = (
    <ProductFilters
      categories={categories}
      categoryCounts={categoryCounts}
      totalCount={shopProducts.length}
      selectedCategory={filters.category}
      onCategoryChange={updateCategory}
      minPrice={filters.minPrice}
      maxPrice={filters.maxPrice}
      onMinPriceChange={updateMinPrice}
      onMaxPriceChange={updateMaxPrice}
      priceBounds={priceBounds}
      hasActiveFilters={filtersActive}
      onClearFilters={clearAllFilters}
    />
  );

  return (
    <div className="bg-white">
      <ShopHeader totalProducts={shopProducts.length} />

      <div ref={catalogTopRef} className="scroll-mt-24">
        <Container className="py-10 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
            <div className="hidden lg:sticky lg:top-24 lg:block">{filterPanel}</div>

            <div className="min-w-0">
              <ShopToolbar
                search={filters.search}
                onSearchChange={updateSearch}
                sort={filters.sort}
                onSortChange={updateSort}
                matchingCount={paginated.totalItems}
                totalCount={shopProducts.length}
                hasActiveFilters={filtersActive}
                activeFilterCount={activeFilterCount}
                onClearFilters={clearAllFilters}
                onOpenMobileFilters={() => setMobileDrawerOpen(true)}
              />

              <p className="mt-4 text-xs text-charcoal/45 sm:text-sm">
                عرض توضيحي ببيانات تجريبية؛ الأسعار والتفاصيل ليست مخزوناً حقيقياً.
              </p>

              <div className="mt-6">
                {paginated.items.length > 0 ? (
                  <>
                    <ProductGrid products={paginated.items} />
                    <ShopPagination
                      currentPage={paginated.currentPage}
                      totalPages={paginated.totalPages}
                      onPageChange={handlePageChange}
                    />
                  </>
                ) : (
                  <ShopEmptyState onResetFilters={clearAllFilters} />
                )}
              </div>
            </div>
          </div>
        </Container>
      </div>

      <MobileFilterDrawer
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        matchingCount={paginated.totalItems}
      >
        {filterPanel}
      </MobileFilterDrawer>
    </div>
  );
}
