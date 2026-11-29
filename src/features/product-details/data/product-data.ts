import {
  categories,
  type MockCategory,
  type MockProduct,
  type ProductArtworkKind,
} from "@/features/home/data";
import { shopProducts } from "@/features/shop/data/shop-products";

export interface ProductVisual {
  id: string;
  src?: string;
  artwork: ProductArtworkKind;
  alt: string;
}

export interface ProductSelection {
  price: number;
  compareAtPrice?: number;
  imageSrc?: string;
  artwork: ProductArtworkKind;
  sku?: string;
  stock?: number;
  inStock?: boolean;
  variantLabel?: string;
}

export interface ProductAvailability {
  label: string;
  available: boolean;
}

export function findProductBySlug(slug: string): MockProduct | undefined {
  return shopProducts.find((product) => product.slug === slug);
}

export function getCategoryForProduct(
  product: MockProduct,
): MockCategory | undefined {
  return categories.find((category) => category.id === product.categoryId);
}

export function getProductVisuals(product: MockProduct): ProductVisual[] {
  const sources: string[] = [];
  const variantImages = (product.variants ?? [])
    .map((variant) => variant.imageSrc)
    .filter((src): src is string => Boolean(src));
  const candidates = [
    ...(product.images ?? []),
    ...variantImages,
    ...(product.imageSrc ? [product.imageSrc] : []),
  ];

  for (const source of candidates) {
    if (source && !sources.includes(source)) sources.push(source);
  }

  if (sources.length === 0) {
    return [
      {
        id: "artwork",
        artwork: product.artwork,
        alt: `صورة ${product.name}`,
      },
    ];
  }

  return sources.map((src, index) => ({
    id: `image-${index}`,
    src,
    artwork: product.artwork,
    alt: index === 0 ? `صورة ${product.name}` : `صورة ${product.name} ${index + 1}`,
  }));
}

export function getRelatedProducts(product: MockProduct, limit = 4): MockProduct[] {
  const others = shopProducts.filter((item) => item.id !== product.id);
  const sameCategory = others.filter(
    (item) => item.categoryId === product.categoryId,
  );
  const remaining = others.filter(
    (item) => item.categoryId !== product.categoryId,
  );

  return [...sameCategory, ...remaining].slice(0, limit);
}

export function resolveProductSelection(
  product: MockProduct,
  variantId: string | null,
): ProductSelection {
  const variant = product.variants?.find((item) => item.id === variantId);

  return {
    price: variant?.price ?? product.price,
    compareAtPrice: variant?.compareAtPrice ?? product.compareAtPrice,
    imageSrc: variant?.imageSrc ?? product.imageSrc,
    artwork: variant?.artwork ?? product.artwork,
    sku: variant?.sku ?? product.sku,
    stock: variant?.stock ?? product.stock,
    inStock: variant?.inStock ?? product.inStock,
    variantLabel: variant?.label,
  };
}

export function getDiscountPercent(selection: ProductSelection): number | undefined {
  const { price, compareAtPrice } = selection;
  if (!compareAtPrice || compareAtPrice <= price) return undefined;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function getProductAvailability(
  selection: ProductSelection,
): ProductAvailability | undefined {
  if (typeof selection.stock === "number") {
    return {
      label: selection.stock > 0 ? "متوفر" : "غير متوفر",
      available: selection.stock > 0,
    };
  }

  if (typeof selection.inStock === "boolean") {
    return {
      label: selection.inStock ? "متوفر" : "غير متوفر",
      available: selection.inStock,
    };
  }

  return undefined;
}
