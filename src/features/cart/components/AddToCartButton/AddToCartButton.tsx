"use client";

import { useEffect, useMemo, useState } from "react";
import { BagIcon, CheckIcon } from "@/components/shared";
import type { MockProduct } from "@/features/home/data";
import {
  getProductAvailability,
  resolveProductSelection,
} from "@/features/product-details/data";
import { cn } from "@/lib/utils";
import { useCart } from "../../state";

export interface AddToCartButtonProps {
  product: MockProduct;
  className?: string;
}

export function AddToCartButton({ product, className }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [status, setStatus] = useState<"idle" | "added" | "error">("idle");

  const defaultVariant = useMemo(() => {
    const variants = product.variants ?? [];
    const availableVariant = variants.find(
      (variant) =>
        variant.inStock !== false &&
        (typeof variant.stock !== "number" || variant.stock > 0),
    );

    return availableVariant ?? variants[0] ?? null;
  }, [product]);

  const selection = useMemo(
    () => resolveProductSelection(product, defaultVariant?.id ?? null),
    [product, defaultVariant],
  );
  const availability = useMemo(
    () => getProductAvailability(selection),
    [selection],
  );
  const unavailable = availability?.available === false;

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 1500);
    return () => window.clearTimeout(timer);
  }, [status]);

  function handleAdd() {
    if (unavailable || status === "added") return;

    try {
      addItem({
        productId: product.id,
        name: product.name,
        slug: product.slug,
        price: selection.price,
        quantity: 1,
        imageUrl: selection.imageSrc ?? product.imageSrc,
        variantId: defaultVariant?.id,
        variantLabel: selection.variantLabel,
        sku: selection.sku,
        currency: product.currency,
      });
      setStatus("added");
    } catch {
      setStatus("error");
    }
  }

  const label =
    status === "added"
      ? `تمت إضافة ${product.name} إلى السلة`
      : status === "error"
        ? "تعذرت الإضافة، حاول مرة أخرى"
        : unavailable
          ? `${product.name} غير متوفر حالياً`
          : `إضافة ${product.name} إلى السلة`;

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={unavailable || status === "added"}
      aria-label={label}
      title={unavailable ? label : undefined}
      className={cn(
        "inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-forest px-4 text-xs font-semibold text-cream transition-all duration-300 hover:bg-forest/90 hover:shadow-md active:scale-[0.98] disabled:cursor-default sm:h-11 sm:text-sm",
        status === "added" && "bg-sage text-forest hover:bg-sage",
        status === "error" && "bg-orange text-white hover:bg-orange",
        unavailable && "cursor-not-allowed bg-forest/35 text-cream/80 hover:bg-forest/35 hover:shadow-none",
        className,
      )}
    >
      {status === "added" ? <CheckIcon className="h-4 w-4" /> : <BagIcon className="h-4 w-4" />}
      <span aria-live="polite">
        {status === "added"
          ? "تمت الإضافة للسلة"
          : status === "error"
            ? "حاول مرة أخرى"
            : unavailable
              ? "غير متوفر"
              : "أضف للسلة"}
      </span>
    </button>
  );
}
