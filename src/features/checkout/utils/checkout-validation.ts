import { CHECKOUT_ADDRESS_DETAILS_LIMIT, CHECKOUT_NOTES_LIMIT } from "./checkout-values";
import type {
  CheckoutErrors,
  CheckoutFormValues,
  CheckoutValidationContext,
} from "./checkout-values";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isSaudiPhone(value: string): boolean {
  const digits = value.replace(/[\s\-()]/g, "");

  if (/^\+966\d{9}$/.test(digits)) return /^\+9665\d{8}$/.test(digits);
  if (/^00966\d{9}$/.test(digits)) return /^009665\d{8}$/.test(digits);
  if (/^966\d{9}$/.test(digits)) return /^9665\d{8}$/.test(digits);

  return /^05\d{8}$/.test(digits);
}

export function isEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function validateCheckoutValues(
  values: CheckoutFormValues,
  context: CheckoutValidationContext,
): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (!context.hasItems) {
    errors.cart = "سلتك فارغة. أضف منتجات قبل إتمام الطلب.";
  }

  if (context.hasInvalidItems) {
    errors.items = "بعض منتجات السلة لم تعد متاحة. راجع السلة قبل المتابعة.";
  }

  if (values.fullName.trim().length < 2) {
    errors.fullName = "يرجى إدخال الاسم الكامل (حرفان على الأقل).";
  }

  if (!values.phone.trim()) {
    errors.phone = "رقم الجوال مطلوب.";
  } else if (!isSaudiPhone(values.phone)) {
    errors.phone = "أدخل رقم جوال سعودي صحيح، مثل 05xxxxxxxx أو +9665xxxxxxxx.";
  }

  if (!values.email.trim()) {
    errors.email = "البريد الإلكتروني مطلوب.";
  } else if (!isEmail(values.email)) {
    errors.email = "أدخل بريداً إلكترونياً صحيحاً.";
  }

  if (!values.city.trim()) errors.city = "المدينة مطلوبة.";
  if (!values.district.trim()) errors.district = "الحي مطلوب.";
  if (!values.street.trim()) errors.street = "اسم الشارع مطلوب.";

  if (!values.buildingNumber.trim()) {
    errors.buildingNumber = "رقم المبنى مطلوب.";
  } else if (!/^\d+$/.test(values.buildingNumber.trim())) {
    errors.buildingNumber = "أدخل رقم المبنى بالأرقام فقط.";
  }

  if (values.postalCode.trim() && !/^\d{5}$/.test(values.postalCode.trim())) {
    errors.postalCode = "الرمز البريدي يجب أن يتكون من 5 أرقام.";
  }

  if (values.addressDetails.trim().length > CHECKOUT_ADDRESS_DETAILS_LIMIT) {
    errors.addressDetails = `تفاصيل العنوان لا تتجاوز ${CHECKOUT_ADDRESS_DETAILS_LIMIT} حرفاً.`;
  }

  if (values.notes.trim().length > CHECKOUT_NOTES_LIMIT) {
    errors.notes = `الملاحظات لا تتجاوز ${CHECKOUT_NOTES_LIMIT} حرفاً.`;
  }

  if (!context.availableDeliveryMethodIds.includes(values.deliveryMethod)) {
    errors.deliveryMethod = context.availableDeliveryMethodIds.length
      ? "اختر طريقة شحن متاحة."
      : "خيارات الشحن لم تُفعّل بعد، لا يمكن إتمام الطلب.";
  }

  if (!context.availablePaymentMethodIds.includes(values.paymentMethod)) {
    errors.paymentMethod = context.availablePaymentMethodIds.length
      ? "اختر طريقة دفع متاحة."
      : "طرق الدفع لم تُفعّل بعد، لا يمكن إتمام الطلب.";
  }

  return errors;
}
