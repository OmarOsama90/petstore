import { Breadcrumbs, Container } from "@/components/shared";
import { routes } from "@/config";
import { cn } from "@/lib/utils";

export interface ShopHeaderProps {
  totalProducts: number;
  className?: string;
}

export function ShopHeader({ totalProducts, className }: ShopHeaderProps) {
  return (
    <section
      className={cn("border-b border-sage/25 bg-cream", className)}
      aria-labelledby="shop-page-title"
    >
      <Container className="py-10 sm:py-14 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "الرئيسية", href: routes.store.home },
            { label: "المتجر" },
          ]}
        />

        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/40 bg-white/80 px-3 py-1 text-xs font-semibold text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" />
              متجر نيو
            </span>
            <h1
              id="shop-page-title"
              className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl"
            >
              تسوق مستلزمات أليفك
            </h1>
            <p className="mt-3 text-balance text-base leading-relaxed text-charcoal/70 sm:text-lg">
              اختر من بين تشكيلة مرتبة من طعام القطط والكلاب، الألعاب، الإكسسوارات، ومنتجات العناية اليومية.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-2xl border border-sage/30 bg-white px-4 py-2.5 shadow-sm sm:self-auto">
            <span className="h-2 w-2 rounded-full bg-forest" aria-hidden="true" />
            <span className="text-sm font-semibold text-forest">
              {totalProducts} {totalProducts === 1 ? "منتج متاح" : "منتجاً متاحاً"}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
