import type { ProductArtworkKind } from "@/features/home/data";
import {
  findProductBySlug,
  resolveProductSelection,
} from "@/features/product-details/data";
import { routes } from "@/config/routes";
import type { CartItem } from "@/types";

export interface CartProductDetails {
  exists: boolean;
  productName: string;
  productHref: string;
  imageSrc?: string;
  artwork?: ProductArtworkKind;
  sku?: string;
  variantLabel?: string;
  compareAtPrice?: number;
  maxQuantity?: number;
  available?: boolean;
}

export function getCartProductDetails(item: CartItem): CartProductDetails {
  const product = findProductBySlug(item.slug);
  const selection = product
    ? resolveProductSelection(product, item.variantId ?? null)
    : undefined;

  const maxQuantity =
    typeof selection?.stock === "number" && selection.stock > 0
      ? selection.stock
      : undefined;

  const available =
    typeof selection?.stock === "number"
      ? selection.stock > 0
      : selection?.inStock;

  return {
    exists: Boolean(product),
    productName: product?.name ?? item.name,
    productHref: routes.store.product(item.slug),
    imageSrc: item.imageUrl ?? selection?.imageSrc,
    artwork: selection?.artwork ?? product?.artwork,
    sku: item.sku ?? selection?.sku,
    variantLabel: item.variantLabel ?? selection?.variantLabel,
    compareAtPrice: selection?.compareAtPrice,
    maxQuantity,
    available,
  };
}
