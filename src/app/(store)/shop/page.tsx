import type { Metadata } from "next";
import { ShopCatalog } from "@/features/shop";

export const metadata: Metadata = {
  title: "المتجر",
  description:
    "تصفح جميع مستلزمات القطط والكلاب من طعام، ألعاب، إكسسوارات، ومنتجات عناية يومية في متجر نيو.",
};

export default function ShopPage() {
  return <ShopCatalog />;
}
