import type { Metadata } from "next";
import { CartExperience } from "@/features/cart";

export const metadata: Metadata = {
  title: "سلة التسوق",
  description: "راجع منتجات سلتك وكمياتها قبل إتمام الطلب من متجر نيو.",
};

export default function CartPage() {
  return (
    <main>
      <CartExperience />
    </main>
  );
}
