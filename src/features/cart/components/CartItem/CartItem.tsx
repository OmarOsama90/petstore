"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ImageSlot } from "@/components/shared";
import { ProductArtwork } from "@/features/home/components/BestSellersSection";
import type { CartLine } from "@/features/cart";
import {
  formatCartCurrency,
  formatCartNumber,
  getCartLineTotal,
  getCartProductDetails,
} from "../../utils";
import { PawIcon, TrashIcon } from "../CartIcons";
import { CartQuantitySelector } from "../CartQuantitySelector";

export interface CartItemProps {
  item: CartLine;
  onQuantityChange: (key: string, quantity: number) => void;
  onRemove: (item: CartLine) => void;
}

export function CartItem({
  item,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  const prefersReducedMotion = useReducedMotion();
  const details = useMemo(() => getCartProductDetails(item), [item]);
  const lineTotal = getCartLineTotal(item);
  const currency = item.currency ?? "SAR";
  const compareAtPrice =
    details.compareAtPrice && details.compareAtPrice > item.price
      ? details.compareAtPrice
      : undefined;
  const stockNotice =
    details.available === false
      ? "غير متوفر حالياً"
      : details.maxQuantity !== undefined && item.quantity >= details.maxQuantity
        ? `الحد الأقصى المتوفر ${formatCartNumber(details.maxQuantity)}`
        : undefined;

  const fallback = details.artwork ? (
    <ProductArtwork kind={details.artwork} />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-cream text-sage">
      <PawIcon className="h-12 w-12" />
    </div>
  );

  return (
    <div className="flex flex-col gap-4 py-6 first:pt-0 last:pb-0 sm:flex-row sm:gap-5">
      <Link
        href={details.productHref}
        aria-label={`عرض ${details.productName}`}
        className="group block h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-forest/10 bg-cream sm:h-32 sm:w-32"
      >
        <ImageSlot
          src={details.imageSrc}
          alt={details.productName}
          fallback={fallback}
          className="h-full w-full"
          sizes="(max-width: 640px) 96px, 128px"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Link
              href={details.productHref}
              className="text-base font-bold text-forest transition-colors hover:text-orange sm:text-lg"
            >
              {details.productName}
            </Link>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              {details.variantLabel ? (
                <span className="rounded-full bg-sage/20 px-2.5 py-1 text-xs font-semibold text-forest">
                  {details.variantLabel}
                </span>
              ) : null}
              {details.sku ? (
                <span className="text-xs text-charcoal/50">
                  رقم المنتج: {details.sku}
                </span>
              ) : null}
            </div>

            {stockNotice ? (
              <p className="mt-2 text-xs font-medium text-orange">{stockNotice}</p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => onRemove(item)}
            aria-label={`إزالة ${details.productName} من السلة`}
            className="flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-2 text-sm font-medium text-charcoal/60 transition-colors hover:bg-orange/10 hover:text-orange"
          >
            <TrashIcon className="h-4 w-4" />
            <span className="hidden sm:inline">إزالة</span>
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs text-charcoal/50">سعر الوحدة</p>
            <p className="mt-1 text-sm font-semibold text-charcoal">
              {formatCartCurrency(item.price, currency)}
              {compareAtPrice ? (
                <span className="mr-2 text-xs font-normal text-charcoal/40 line-through">
                  {formatCartCurrency(compareAtPrice, currency)}
                </span>
              ) : null}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <CartQuantitySelector
              value={item.quantity}
              itemName={details.productName}
              max={details.maxQuantity}
              soldOut={details.available === false}
              onChange={(quantity) => onQuantityChange(item.key, quantity)}
              onDecrementAtMinimum={() => onRemove(item)}
            />

            <div className="text-left">
              <p className="text-xs text-charcoal/50">المجموع</p>
              <motion.p
                key={lineTotal}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 4, color: "#E99A58" }
                }
                animate={{ opacity: 1, y: 0, color: "#244B3C" }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                className="mt-1 text-base font-bold sm:text-lg"
              >
                {formatCartCurrency(lineTotal, currency)}
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
