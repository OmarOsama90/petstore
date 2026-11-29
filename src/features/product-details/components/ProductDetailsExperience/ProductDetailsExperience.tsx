"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/shared";
import { useCart } from "@/features/cart";
import type { MockProduct } from "@/features/home/data";
import {
  getCategoryForProduct,
  getProductAvailability,
  getProductVisuals,
  resolveProductSelection,
} from "../../data";
import { MobileStickyPurchaseBar } from "../MobileStickyPurchaseBar";
import { ProductActions, type ProductActionsStatus } from "../ProductActions";
import { ProductDescription } from "../ProductDescription";
import { ProductGallery } from "../ProductGallery";
import { ProductImageLightbox } from "../ProductImageLightbox";
import { ProductInfo } from "../ProductInfo";
import { ProductQuantitySelector } from "../ProductQuantitySelector";
import { ProductVariantSelector } from "../ProductVariantSelector";

export interface ProductDetailsExperienceProps {
  product: MockProduct;
}

export function ProductDetailsExperience({ product }: ProductDetailsExperienceProps) {
  const { addItem } = useCart();
  const prefersReducedMotion = useReducedMotion();
  const purchaseRef = useRef<HTMLDivElement>(null);

  const baseVisuals = useMemo(() => getProductVisuals(product), [product]);
  const category = useMemo(() => getCategoryForProduct(product), [product]);
  const variants = product.variants ?? [];

  const [variantId, setVariantId] = useState<string | null>(variants[0]?.id ?? null);
  const [visualIndex, setVisualIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [status, setStatus] = useState<ProductActionsStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>();
  const [showStickyBar, setShowStickyBar] = useState(false);

  const selection = useMemo(
    () => resolveProductSelection(product, variantId),
    [product, variantId],
  );
  const availability = useMemo(
    () => getProductAvailability(selection),
    [selection],
  );
  const visuals = useMemo(
    () =>
      baseVisuals.map((visual) =>
        visual.src ? visual : { ...visual, artwork: selection.artwork },
      ),
    [baseVisuals, selection.artwork],
  );

  const available = availability?.available ?? true;
  const effectiveQuantity =
    typeof selection.stock === "number" && selection.stock > 0
      ? Math.min(quantity, selection.stock)
      : quantity;

  useEffect(() => {
    const target = purchaseRef.current;
    if (!target || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (status !== "added") return;
    const timer = window.setTimeout(() => setStatus("idle"), 1800);
    return () => window.clearTimeout(timer);
  }, [status]);

  function handleVariantSelect(nextVariantId: string) {
    setVariantId(nextVariantId);
    const variant = product.variants?.find((item) => item.id === nextVariantId);
    if (!variant?.imageSrc) return;
    const nextIndex = visuals.findIndex((visual) => visual.src === variant.imageSrc);
    if (nextIndex >= 0) setVisualIndex(nextIndex);
  }

  function handleAddToCart() {
    if (!available || status === "added" || status === "adding") return;
    setStatus("adding");

    try {
      addItem({
        productId: product.id,
        name: product.name,
        slug: product.slug,
        price: selection.price,
        quantity: effectiveQuantity,
        imageUrl: selection.imageSrc ?? product.imageSrc,
        variantId: variantId ?? undefined,
        variantLabel: selection.variantLabel,
        sku: selection.sku,
        currency: product.currency,
      });
      setErrorMessage(undefined);
      setStatus("added");
    } catch {
      setErrorMessage("تعذرت إضافة المنتج إلى السلة. حاول مرة أخرى.");
      setStatus("error");
    }
  }

  const reveal = (index: number) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.46,
      delay: prefersReducedMotion ? 0 : index * 0.07,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  });

  return (
    <section className="bg-white">
      <Container className="py-8 sm:py-10 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
          <motion.div {...reveal(0)} className="min-w-0">
            <ProductGallery
              productName={product.name}
              visuals={visuals}
              selectedIndex={visualIndex}
              onSelectIndex={setVisualIndex}
              onOpenLightbox={() => setLightboxOpen(true)}
            />
          </motion.div>

          <div className="flex min-w-0 flex-col gap-6">
            <motion.div {...reveal(1)}>
              <ProductInfo
                product={product}
                category={category}
                selection={selection}
                availability={availability}
              />
            </motion.div>

            {variants.length > 0 ? (
              <motion.div {...reveal(2)}>
                <ProductVariantSelector
                  variants={variants}
                  selectedVariantId={variantId}
                  onSelect={handleVariantSelect}
                />
              </motion.div>
            ) : null}

            <motion.div {...reveal(3)}>
              <ProductQuantitySelector
                key={variantId ?? "default"}
                value={effectiveQuantity}
                onChange={setQuantity}
                max={selection.stock}
              />
            </motion.div>

            <motion.div ref={purchaseRef} {...reveal(4)}>
              <ProductActions
                status={status}
                available={available}
                onAddToCart={handleAddToCart}
                errorMessage={errorMessage}
              />
            </motion.div>
          </div>
        </div>
      </Container>

      <ProductDescription product={product} />

      <div className="h-24 lg:hidden" aria-hidden="true" />

      <ProductImageLightbox
        open={lightboxOpen}
        visuals={visuals}
        index={visualIndex}
        productName={product.name}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setVisualIndex}
      />

      <MobileStickyPurchaseBar
        visible={showStickyBar}
        product={product}
        price={selection.price}
        compareAtPrice={selection.compareAtPrice}
        available={available}
        status={status}
        onAddToCart={handleAddToCart}
      />
    </section>
  );
}
