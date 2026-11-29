import type { CategoryArtworkKind, MockProduct } from "@/features/home/data";

export type ShopSortOption = "featured" | "price-asc" | "price-desc";

export type ShopCategoryFilter = "all" | CategoryArtworkKind;

export interface ShopFilterState {
  search: string;
  category: ShopCategoryFilter;
  minPrice: string;
  maxPrice: string;
  sort: ShopSortOption;
}

export const DEFAULT_SHOP_FILTERS: ShopFilterState = {
  search: "",
  category: "all",
  minPrice: "",
  maxPrice: "",
  sort: "featured",
};

export const SHOP_PAGE_SIZE = 6;

function parsePriceInput(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export function filterAndSortProducts(
  products: readonly MockProduct[],
  filters: ShopFilterState,
): MockProduct[] {
  const normalizedSearch = filters.search.trim().toLowerCase();
  const min = parsePriceInput(filters.minPrice);
  const max = parsePriceInput(filters.maxPrice);

  const filtered = products.filter((product) => {
    if (filters.category !== "all" && product.categoryId !== filters.category) {
      return false;
    }

    if (normalizedSearch && !product.name.toLowerCase().includes(normalizedSearch)) {
      return false;
    }

    if (min !== null && product.price < min) {
      return false;
    }

    if (max !== null && product.price > max) {
      return false;
    }

    return true;
  });

  if (filters.sort === "price-asc") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }

  if (filters.sort === "price-desc") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }

  return filtered;
}

export interface PaginatedResult<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
}

export function paginateProducts<T>(
  items: readonly T[],
  requestedPage: number,
  pageSize: number = SHOP_PAGE_SIZE,
): PaginatedResult<T> {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const startIndex = (currentPage - 1) * pageSize;

  return {
    items: items.slice(startIndex, startIndex + pageSize),
    totalItems,
    totalPages,
    currentPage,
  };
}

export function hasActiveShopFilters(filters: ShopFilterState): boolean {
  return (
    filters.search.trim().length > 0 ||
    filters.category !== "all" ||
    filters.minPrice.trim().length > 0 ||
    filters.maxPrice.trim().length > 0 ||
    filters.sort !== "featured"
  );
}

export function countActiveFilterControls(filters: ShopFilterState): number {
  let count = 0;
  if (filters.category !== "all") count += 1;
  if (filters.minPrice.trim().length > 0 || filters.maxPrice.trim().length > 0) count += 1;
  return count;
}

export function getPriceBounds(products: readonly MockProduct[]): { min: number; max: number } {
  if (products.length === 0) return { min: 0, max: 0 };
  let min = products[0].price;
  let max = products[0].price;
  for (const product of products) {
    if (product.price < min) min = product.price;
    if (product.price > max) max = product.price;
  }
  return { min, max };
}
