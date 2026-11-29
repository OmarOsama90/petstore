"use client";

import { useRef, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PawIcon, SparkIcon } from "@/components/shared";
import { ProductArtwork } from "@/features/home";
import { cn } from "@/lib/utils";
import type { ProductVisual } from "../../data";

export interface ProductGalleryProps {
  productName: string;
  visuals: readonly ProductVisual[];
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onOpenLightbox: () => void;
  className?: string;
}

export function ProductGallery({
  productName,
  visuals,
  selectedIndex,
  onSelectIndex,
  onOpenLightbox,
  className,
}: ProductGalleryProps) {
  const thumbnailRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();
  const visual = visuals[selectedIndex];
  const duration = prefersReducedMotion ? 0 : 0.3;

  function handleThumbnailKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;

    if (event.key === "ArrowLeft") nextIndex = (index + 1) % visuals.length;
    if (event.key === "ArrowRight") nextIndex = (index - 1 + visuals.length) % visuals.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = visuals.length - 1;

    if (nextIndex === null) return;
    event.preventDefault();
    onSelectIndex(nextIndex);
    thumbnailRefs.current[nextIndex]?.focus();
  }

  if (!visual) return null;

  return (
    <div className={cn("flex flex-col gap-3 sm:gap-4", className)}>
      <div className="group/gallery relative aspect-square w-full overflow-hidden rounded-[28px] border border-sage/25 bg-sage/10 shadow-sm">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={visual.id}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
            transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            {visual.src ? (
              <Image
                src={visual.src}
                alt={visual.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="object-cover transition-transform duration-500 group-hover/gallery:scale-105"
              />
            ) : (
              <div className="h-full w-full">
                <ProductArtwork kind={visual.artwork} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={onOpenLightbox}
          aria-label={`عرض صورة ${productName} بحجم كبير`}
          className="absolute inset-0 z-10 cursor-zoom-in rounded-[28px] focus-visible:outline-offset-[-4px]"
        >
          <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1.5 text-[11px] font-semibold text-forest opacity-0 shadow-sm transition-opacity duration-300 group-hover/gallery:opacity-100 focus-visible:opacity-100 sm:text-xs">
            <SparkIcon className="h-3.5 w-3.5" />
            اضغط للتكبير
          </span>
        </button>
      </div>

      {visuals.length > 1 ? (
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="صور المنتج">
          {visuals.map((item, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  thumbnailRefs.current[index] = node;
                }}
                type="button"
                onClick={() => onSelectIndex(index)}
                onKeyDown={(event) => handleThumbnailKeyDown(event, index)}
                aria-label={`عرض الصورة ${index + 1} من ${visuals.length}`}
                aria-pressed={isSelected}
                className={cn(
                  "relative h-16 w-16 overflow-hidden rounded-2xl border-2 bg-sage/10 p-1 transition-all duration-200 hover:-translate-y-0.5 sm:h-20 sm:w-20",
                  isSelected
                    ? "border-forest shadow-md shadow-forest/10"
                    : "border-sage/30 hover:border-sage/70",
                )}
              >
                {item.src ? (
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                ) : (
                  <ProductArtwork kind={item.artwork} />
                )}
                {isSelected ? (
                  <span className="absolute inset-1 rounded-xl ring-2 ring-forest/20" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-sage/15 px-3 py-1.5 text-xs font-medium text-forest">
          <PawIcon className="h-4 w-4" />
          الصورة المتاحة للمنتج
        </div>
      )}
    </div>
  );
}
