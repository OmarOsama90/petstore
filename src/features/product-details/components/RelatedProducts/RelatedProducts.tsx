"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeftIcon, Container, ProductCard, SectionHeading } from "@/components/shared";
import { routes } from "@/config";
import { ProductArtwork } from "@/features/home";
import type { MockProduct } from "@/features/home/data";
import { cn } from "@/lib/utils";
import { RelatedAddButton } from "../RelatedAddButton";

export interface RelatedProductsProps {
  products: readonly MockProduct[];
  className?: string;
}

export function RelatedProducts({ products, className }: RelatedProductsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className={cn("border-t border-sage/20 bg-cream", className)}
      aria-labelledby="related-products-heading"
    >
      <Container className="py-12 sm:py-16 lg:py-20">
        <SectionHeading
          id="related-products-heading"
          title="منتجات ممكن تعجبك"
          description="اختيارات قريبة من المنتج الذي تتصفحه."
          action={
            <Link
              href={routes.store.shop}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-orange"
            >
              عرض المتجر
              <ArrowLeftIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
          }
        />

        {products.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.42,
                  delay: prefersReducedMotion ? 0 : Math.min(index, 3) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <ProductCard
                  product={product}
                  imageFallback={<ProductArtwork kind={product.artwork} />}
                  imageSizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 25vw"
                  action={<RelatedAddButton product={product} />}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-sage/25 bg-white/70 p-8 text-center">
            <p className="text-sm text-charcoal/65">لا توجد منتجات مشابهة متاحة حالياً.</p>
            <Link
              href={routes.store.shop}
              className="mt-4 inline-flex rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest/90"
            >
              تصفح المتجر
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
