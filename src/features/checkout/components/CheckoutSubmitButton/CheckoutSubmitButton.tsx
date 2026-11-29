"use client";

import type { CheckoutSubmissionState } from "../../utils";

export interface CheckoutSubmitButtonProps {
  state: CheckoutSubmissionState;
  formId?: string;
  variant?: "inline" | "sticky";
  className?: string;
}

export function CheckoutSubmitButton({
  state,
  formId,
  variant = "inline",
  className,
}: CheckoutSubmitButtonProps) {
  const awaiting = state === "awaiting-integration";

  return (
    <button
      type="submit"
      form={formId}
      disabled={awaiting}
      aria-describedby="checkout-submission-status"
      className={`w-full rounded-2xl bg-forest px-6 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:bg-forest/90 disabled:cursor-not-allowed disabled:bg-forest/40 ${
        variant === "sticky" ? "sm:w-auto sm:min-w-48" : ""
      } ${className ?? ""}`}
    >
      {awaiting ? "بانتظار تفعيل الطلب" : "إتمام الطلب"}
    </button>
  );
}
