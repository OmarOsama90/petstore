"use client";

import {
  CheckoutField,
  CheckoutTextAreaField,
} from "../CheckoutField";
import { CheckoutSection } from "../CheckoutSection";
import {
  CHECKOUT_ADDRESS_DETAILS_LIMIT,
  type CheckoutErrors,
  type CheckoutFormField,
  type CheckoutFormValues,
} from "../../utils";

export interface ShippingAddressFormProps {
  values: Pick<
    CheckoutFormValues,
    | "city"
    | "district"
    | "street"
    | "buildingNumber"
    | "apartment"
    | "postalCode"
    | "addressDetails"
  >;
  errors: CheckoutErrors;
  index?: number;
  className?: string;
  onChange: (field: CheckoutFormField, value: string) => void;
  onBlur: (field: CheckoutFormField) => void;
}

export function ShippingAddressForm({
  values,
  errors,
  index = 1,
  className,
  onChange,
  onBlur,
}: ShippingAddressFormProps) {
  return (
    <CheckoutSection
      index={index}
      title="عنوان الشحن"
      description="أدخل عنوانك داخل المملكة العربية السعودية بدقة."
      className={className}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <CheckoutField
          name="city"
          label="المدينة"
          required
          value={values.city}
          error={errors.city}
          onChange={(event) => onChange("city", event.target.value)}
          onBlur={() => onBlur("city")}
          placeholder="مثال: الرياض"
          autoComplete="address-level2"
        />

        <CheckoutField
          name="district"
          label="الحي"
          required
          value={values.district}
          error={errors.district}
          onChange={(event) => onChange("district", event.target.value)}
          onBlur={() => onBlur("district")}
          placeholder="مثال: حي النرجس"
          autoComplete="address-level3"
        />

        <CheckoutField
          name="street"
          label="اسم الشارع"
          required
          value={values.street}
          error={errors.street}
          onChange={(event) => onChange("street", event.target.value)}
          onBlur={() => onBlur("street")}
          placeholder="مثال: شارع الملك فهد"
          autoComplete="street-address"
          containerClassName="sm:col-span-2"
        />

        <CheckoutField
          name="buildingNumber"
          label="رقم المبنى"
          required
          inputMode="numeric"
          value={values.buildingNumber}
          error={errors.buildingNumber}
          onChange={(event) => onChange("buildingNumber", event.target.value)}
          onBlur={() => onBlur("buildingNumber")}
          placeholder="مثال: 24"
        />

        <CheckoutField
          name="apartment"
          label="الشقة / الوحدة"
          value={values.apartment}
          error={errors.apartment}
          onChange={(event) => onChange("apartment", event.target.value)}
          onBlur={() => onBlur("apartment")}
          placeholder="مثال: شقة 3"
        />

        <CheckoutField
          name="postalCode"
          label="الرمز البريدي"
          inputMode="numeric"
          dir="ltr"
          value={values.postalCode}
          error={errors.postalCode}
          onChange={(event) => onChange("postalCode", event.target.value)}
          onBlur={() => onBlur("postalCode")}
          placeholder="12345"
          autoComplete="postal-code"
          className="text-left"
        />

        <CheckoutTextAreaField
          name="addressDetails"
          label="تفاصيل إضافية للعنوان"
          value={values.addressDetails}
          error={errors.addressDetails}
          onChange={(event) => onChange("addressDetails", event.target.value)}
          onBlur={() => onBlur("addressDetails")}
          placeholder="علامة مميزة، رقم الدور، أو أي توضيح يساعد على الوصول"
          currentLength={values.addressDetails.length}
          limit={CHECKOUT_ADDRESS_DETAILS_LIMIT}
          maxLength={CHECKOUT_ADDRESS_DETAILS_LIMIT}
          containerClassName="sm:col-span-2"
        />
      </div>
    </CheckoutSection>
  );
}
