"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Breadcrumbs, Container } from "@/components/shared";
import { routes } from "@/config";
import type { BreadcrumbItem } from "@/types";

export interface CheckoutHeaderProps {
  itemCount: number;
}

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "الرئيسية", href: routes.store.home },
  { label: "السلة", href: routes.store.cart },
  { label: "إتمام الطلب" },
];

export function CheckoutHeader({ itemCount }: CheckoutHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-b border-forest/10 bg-white/70">
      <Container className="py-8 sm:py-10 lg:py-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Breadcrumbs items={breadcrumbItems} />
          <h1 className="mt-5 text-3xl font-bold text-forest sm:text-4xl">
            إتمام الطلب
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-charcoal/60 sm:text-base">
            {itemCount > 0
              ? `راجع طلبك الذي يحتوي على ${itemCount} منتج، وأدخل بيانات التواصل والشحن.`
              : "أدخل بيانات التواصل والشحن لمراجعة طلبك بعد إضافة المنتجات."}
            {" "}لن يتم إنشاء طلب فعلي قبل تفعيل الشحن والدفع.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
