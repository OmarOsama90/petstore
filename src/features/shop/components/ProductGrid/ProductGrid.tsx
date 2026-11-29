"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ProductCard } from "@/components/shared";
import { AddToCartButton } from "@/features/cart/components/AddToCartButton";
import { ProductArtwork } from "@/features/home";
import type { MockProduct } from "@/features/home/data";
import { cn } from "@/lib/utils";

export interface ProductGridProps {
  products: readonly MockProduct[];
  className?: string;
}

export function ProductGrid({ products, className }: ProductGridProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3",
        className,
      )}
    >
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          layout={prefersReducedMotion ? false : "position"}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.38,
            delay: prefersReducedMotion ? 0 : Math.min(index, 5) * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="h-full"
        >
          <ProductCard
            product={product}
            imageFallback={<ProductArtwork kind={product.artwork} />}
            imageSizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 25vw"
            action={<AddToCartButton product={product} />}
          />
        </motion.div>
      ))}
    </div>
  );
}
