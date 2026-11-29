"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/shared";
import type { MockProduct } from "@/features/home/data";
import { cn } from "@/lib/utils";

interface DetailTab {
  id: string;
  label: string;
  content: ReactNode;
}

export interface ProductDescriptionProps {
  product: MockProduct;
  className?: string;
}

export function ProductDescription({ product, className }: ProductDescriptionProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const baseId = useId();
  const prefersReducedMotion = useReducedMotion();

  const tabs = useMemo<DetailTab[]>(() => {
    const result: DetailTab[] = [];
    const overview: ReactNode[] = [];

    if (product.description) {
      overview.push(
        <p key="description" className="text-sm leading-8 text-charcoal/75 sm:text-base">
          {product.description}
        </p>,
      );
    }

    if (product.petType || product.ageSuitability) {
      overview.push(
        <dl key="suitability" className="grid gap-3 sm:grid-cols-2">
          {product.petType ? (
            <div className="rounded-2xl bg-cream/70 p-4">
              <dt className="text-xs font-bold text-charcoal/55">نوع الحيوان</dt>
              <dd className="mt-1 text-sm font-semibold text-forest">{product.petType}</dd>
            </div>
          ) : null}
          {product.ageSuitability ? (
            <div className="rounded-2xl bg-cream/70 p-4">
              <dt className="text-xs font-bold text-charcoal/55">المرحلة العمرية</dt>
              <dd className="mt-1 text-sm font-semibold text-forest">{product.ageSuitability}</dd>
            </div>
          ) : null}
        </dl>,
      );
    }

    if (overview.length > 0) {
      result.push({ id: "overview", label: "نظرة عامة", content: overview });
    }

    if (product.features && product.features.length > 0) {
      result.push({
        id: "features",
        label: "المميزات",
        content: (
          <ul role="list" className="grid gap-2.5 sm:grid-cols-2">
            {product.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 rounded-2xl bg-cream/70 p-3.5 text-sm leading-7 text-charcoal/75"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        ),
      });
    }

    if (product.ingredients) {
      result.push({
        id: "ingredients",
        label: "المكونات",
        content: (
          <p className="text-sm leading-8 text-charcoal/75 sm:text-base">{product.ingredients}</p>
        ),
      });
    }

    if (product.specifications && product.specifications.length > 0) {
      result.push({
        id: "specifications",
        label: "المواصفات",
        content: (
          <dl className="overflow-hidden rounded-2xl border border-sage/25">
            {product.specifications.map((specification) => (
              <div
                key={specification.label}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-sage/20 px-4 py-3 last:border-b-0 even:bg-cream/60"
              >
                <dt className="text-sm font-medium text-charcoal/60">{specification.label}</dt>
                <dd className="text-sm font-bold text-forest">{specification.value}</dd>
              </div>
            ))}
          </dl>
        ),
      });
    }

    if (product.usageInstructions) {
      result.push({
        id: "usage",
        label: "طريقة الاستخدام",
        content: (
          <p className="text-sm leading-8 text-charcoal/75 sm:text-base">
            {product.usageInstructions}
          </p>
        ),
      });
    }

    return result;
  }, [product]);

  const active = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <section className={cn("border-t border-sage/20 bg-white", className)} aria-labelledby="product-description-heading">
      <Container className="py-12 sm:py-16">
        <h2 id="product-description-heading" className="text-xl font-bold text-forest sm:text-2xl">
          تفاصيل المنتج
        </h2>

        {active ? (
          <div className="mt-6">
            <div role="tablist" aria-label="أقسام تفاصيل المنتج" className="flex flex-wrap gap-2">
              {tabs.map((tab) => {
                const isActive = tab.id === active.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`${baseId}-panel-${tab.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.98]",
                      isActive
                        ? "bg-forest text-cream shadow-sm"
                        : "bg-sage/15 text-forest hover:bg-sage/25",
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={active.id}
              role="tabpanel"
              id={`${baseId}-panel-${active.id}`}
              aria-labelledby={`${baseId}-tab-${active.id}`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
              className="mt-5 rounded-3xl border border-sage/20 bg-white p-5 sm:p-6"
            >
              <div className="flex flex-col gap-4">{active.content}</div>
            </motion.div>
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-sage/20 bg-cream/60 p-6 text-sm leading-7 text-charcoal/65 sm:text-base">
            لا تتوفر تفاصيل إضافية لهذا المنتج حالياً.
          </div>
        )}
      </Container>
    </section>
  );
}
