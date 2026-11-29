import Link from "next/link";
import { ArrowLeftIcon, ProductPrice } from "@/components/shared";
import type { MockCategory, MockProduct } from "@/features/home/data";
import { cn } from "@/lib/utils";
import {
  getDiscountPercent,
  type ProductAvailability,
  type ProductSelection,
} from "../../data";

export interface ProductInfoProps {
  product: MockProduct;
  category?: MockCategory;
  selection: ProductSelection;
  availability?: ProductAvailability;
  className?: string;
}

export function ProductInfo({
  product,
  category,
  selection,
  availability,
  className,
}: ProductInfoProps) {
  const discount = getDiscountPercent(selection);
  const shortDescription = product.shortDescription ?? product.description;

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-wrap items-center gap-2">
        {product.badge ? (
          <span className="rounded-full bg-orange/15 px-3 py-1 text-xs font-bold text-orange">
            {product.badge}
          </span>
        ) : null}
        {selection.variantLabel ? (
          <span className="rounded-full bg-sage/20 px-3 py-1 text-xs font-bold text-forest">
            {selection.variantLabel}
          </span>
        ) : null}
        {category ? (
          <Link
            href={category.href}
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal/60 transition-colors duration-300 hover:text-forest"
          >
            {category.name}
            <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
          </Link>
        ) : null}
      </div>

      <div>
        {product.brand ? (
          <p className="mb-1 text-sm font-medium text-orange">{product.brand}</p>
        ) : null}
        <h1 className="text-2xl font-bold leading-snug text-charcoal sm:text-3xl lg:text-4xl">
          {product.name}
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <ProductPrice
          price={selection.price}
          compareAtPrice={selection.compareAtPrice}
          currency={product.currency}
          className="text-xl sm:text-2xl"
        />
        {discount ? (
          <span className="rounded-full bg-forest/10 px-2.5 py-1 text-xs font-bold text-forest">
            خصم {discount}%
          </span>
        ) : null}
      </div>

      {shortDescription ? (
        <p className="text-sm leading-7 text-charcoal/70 sm:text-base">{shortDescription}</p>
      ) : null}

      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-charcoal/60">
        {selection.sku ? (
          <span className="rounded-xl border border-sage/30 bg-white/60 px-3 py-1.5">
            رمز المنتج: {selection.sku}
          </span>
        ) : null}
        {availability ? (
          <span
            className={cn(
              "rounded-xl px-3 py-1.5",
              availability.available ? "bg-forest/10 text-forest" : "bg-red-50 text-red-700",
            )}
          >
            {availability.label}
          </span>
        ) : null}
      </div>

      <p className="text-[11px] leading-5 text-charcoal/45 sm:text-xs">
        عرض توضيحي ببيانات تجريبية؛ الأسعار والتفاصيل ليست مخزوناً حقيقياً.
      </p>
    </div>
  );
}
