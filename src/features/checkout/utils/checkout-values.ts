export const CHECKOUT_NOTES_LIMIT = 500;
export const CHECKOUT_ADDRESS_DETAILS_LIMIT = 300;

export interface CheckoutFormValues {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  street: string;
  buildingNumber: string;
  apartment: string;
  postalCode: string;
  addressDetails: string;
  notes: string;
  deliveryMethod: string;
  paymentMethod: string;
}

export type CheckoutFormField = keyof CheckoutFormValues;
export type CheckoutGeneralField = "cart" | "items";
export type CheckoutField = CheckoutFormField | CheckoutGeneralField;
export type CheckoutErrors = Partial<Record<CheckoutField, string>>;
export type CheckoutTouched = Partial<Record<CheckoutFormField, boolean>>;
export type CheckoutSubmissionState = "idle" | "invalid" | "awaiting-integration";

export interface CheckoutValidationContext {
  hasItems: boolean;
  hasInvalidItems: boolean;
  availableDeliveryMethodIds: readonly string[];
  availablePaymentMethodIds: readonly string[];
}

export const initialCheckoutValues: CheckoutFormValues = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  district: "",
  street: "",
  buildingNumber: "",
  apartment: "",
  postalCode: "",
  addressDetails: "",
  notes: "",
  deliveryMethod: "",
  paymentMethod: "",
};

export const focusableCheckoutFields: CheckoutFormField[] = [
  "fullName",
  "phone",
  "email",
  "city",
  "district",
  "street",
  "buildingNumber",
  "postalCode",
  "deliveryMethod",
  "paymentMethod",
];
