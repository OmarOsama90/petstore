"use client";

import { CheckoutField } from "../CheckoutField";
import { CheckoutSection } from "../CheckoutSection";
import type {
  CheckoutErrors,
  CheckoutFormField,
  CheckoutFormValues,
} from "../../utils";

export interface ContactInformationFormProps {
  values: Pick<CheckoutFormValues, "fullName" | "phone" | "email">;
  errors: CheckoutErrors;
  index?: number;
  className?: string;
  onChange: (field: CheckoutFormField, value: string) => void;
  onBlur: (field: CheckoutFormField) => void;
}

export function ContactInformationForm({
  values,
  errors,
  index = 0,
  className,
  onChange,
  onBlur,
}: ContactInformationFormProps) {
  return (
    <CheckoutSection
      index={index}
      title="معلومات التواصل"
      description="سنستخدم هذه البيانات للتواصل معك بخصوص طلبك فقط."
      className={className}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <CheckoutField
          name="fullName"
          label="الاسم الكامل"
          required
          value={values.fullName}
          error={errors.fullName}
          onChange={(event) => onChange("fullName", event.target.value)}
          onBlur={() => onBlur("fullName")}
          placeholder="مثال: أحمد محمد"
          autoComplete="name"
          containerClassName="sm:col-span-2"
        />

        <CheckoutField
          name="phone"
          label="رقم الجوال"
          required
          type="tel"
          inputMode="tel"
          dir="ltr"
          value={values.phone}
          error={errors.phone}
          onChange={(event) => onChange("phone", event.target.value)}
          onBlur={() => onBlur("phone")}
          placeholder="05xxxxxxxx"
          hint="يمكنك كتابة الرقم بصيغة 05xxxxxxxx أو +9665xxxxxxxx"
          autoComplete="tel"
          className="text-left"
        />

        <CheckoutField
          name="email"
          label="البريد الإلكتروني"
          required
          type="email"
          inputMode="email"
          dir="ltr"
          value={values.email}
          error={errors.email}
          onChange={(event) => onChange("email", event.target.value)}
          onBlur={() => onBlur("email")}
          placeholder="name@example.com"
          autoComplete="email"
          className="text-left"
        />
      </div>
    </CheckoutSection>
  );
}
