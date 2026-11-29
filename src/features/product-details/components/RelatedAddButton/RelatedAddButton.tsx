"use client";

import { useEffect, useState } from "react";
import { BagIcon, CheckIcon } from "@/components/shared";
import { useCart } from "@/features/cart";
import type { MockProduct } from "@/features/home/data";
import { cn } from "@/lib/utils";

export interface RelatedAddButtonProps {
  product: MockProduct;
  className?: string;
}

export function RelatedAddButton({ product, className }: RelatedAddButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1600);
    return () => window.clearTimeout(timer);
  }, [added]);

  function handleAdd() {
    if (added) return;
    try {
      addItem({
        productId: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        quantity: 1,
        imageUrl: product.imageSrc,
        currency: product.currency,
      });
      setAdded(true);
    } catch {
      setAdded(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={added}
      aria-label={added ? `تمت إضافة ${product.name} إلى السلة` : `إضافة ${product.name} إلى السلة`}
      className={cn(
        "inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl text-xs font-bold transition-all duration-300 active:scale-[0.98] disabled:cursor-default",
        added ? "bg-sage text-forest" : "bg-forest text-cream hover:bg-forest/90",
        className,
      )}
    >
      {added ? <CheckIcon className="h-4 w-4" /> : <BagIcon className="h-4 w-4" />}
      <span aria-live="polite">{added ? "تمت الإضافة للسلة" : "أضف للسلة"}</span>
    </button>
  );
}
