import type { Metadata } from "next";
import { CheckoutExperience } from "@/features/checkout";

export const metadata: Metadata = {
  title: "إتمام الطلب",
  description: "راجع طلبك وأدخل بيانات التواصل والشحن في متجر نيو.",
};

export default function CheckoutPage() {
  return <CheckoutExperience />;
}
