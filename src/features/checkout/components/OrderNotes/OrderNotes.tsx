"use client";

import {
  CheckoutTextAreaField,
} from "../CheckoutField";
import { CheckoutSection } from "../CheckoutSection";
import {
  CHECKOUT_NOTES_LIMIT,
  type CheckoutFormField,
} from "../../utils";

export interface OrderNotesProps {
  value: string;
  error?: string;
  index?: number;
  className?: string;
  onChange: (field: CheckoutFormField, value: string) => void;
  onBlur: (field: CheckoutFormField) => void;
}

export function OrderNotes({
  value,
  error,
  index = 4,
  className,
  onChange,
  onBlur,
}: OrderNotesProps) {
  return (
    <CheckoutSection
      index={index}
      title="ملاحظات إضافية على الطلب"
      description="أي توضيح يساعدنا على تجهيز طلبك بشكل أفضل."
      className={className}
    >
      <CheckoutTextAreaField
        name="notes"
        label="ملاحظات إضافية على الطلب"
        value={value}
        error={error}
        onChange={(event) => onChange("notes", event.target.value)}
        onBlur={() => onBlur("notes")}
        placeholder="مثال: يُفضل التسليم بعد الساعة الخامسة"
        currentLength={value.length}
        limit={CHECKOUT_NOTES_LIMIT}
        maxLength={CHECKOUT_NOTES_LIMIT}
      />
    </CheckoutSection>
  );
}
