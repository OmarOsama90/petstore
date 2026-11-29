"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/shared";
import { routes } from "@/config";
import {
  calculateCartTotals,
  formatCartCurrency,
  getCartProductDetails,
  useCart,
} from "@/features/cart";
import {
  deliveryMethods,
  getAvailableMethodIds,
  paymentMethods,
} from "../../config/checkout-methods";
import {
  focusableCheckoutFields,
  initialCheckoutValues,
  validateCheckoutValues,
  type CheckoutErrors,
  type CheckoutFormField,
  type CheckoutSubmissionState,
  type CheckoutTouched,
} from "../../utils";
import { CheckoutEmptyState } from "../CheckoutEmptyState";
import { CheckoutHeader } from "../CheckoutHeader";
import { CheckoutLoadingState } from "../CheckoutLoadingState";
import { CheckoutSubmitButton } from "../CheckoutSubmitButton";
import { ContactInformationForm } from "../ContactInformationForm";
import { DeliveryMethodSelector } from "../DeliveryMethodSelector";
import { InfoIcon } from "../CheckoutIcons";
import { OrderNotes } from "../OrderNotes";
import { OrderSummary } from "../OrderSummary";
import { PaymentMethodSelector } from "../PaymentMethodSelector";
import { ShippingAddressForm } from "../ShippingAddressForm";

const availableDeliveryMethodIds = getAvailableMethodIds(deliveryMethods);
const availablePaymentMethodIds = getAvailableMethodIds(paymentMethods);

export function CheckoutExperience() {
  const { items, itemCount, isHydrated } = useCart();
  const prefersReducedMotion = useReducedMotion();

  const [values, setValues] = useState(initialCheckoutValues);
  const [touched, setTouched] = useState<CheckoutTouched>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submissionState, setSubmissionState] =
    useState<CheckoutSubmissionState>("idle");
  const [showStickyAction, setShowStickyAction] = useState(false);
  const submitRef = useRef<HTMLDivElement>(null);

  const totals = useMemo(() => calculateCartTotals(items), [items]);

  const unavailableLines = useMemo(
    () =>
      items.filter((line) => {
        const details = getCartProductDetails(line);
        return !details.exists || details.available === false;
      }),
    [items],
  );

  const validationContext = useMemo(
    () => ({
      hasItems: items.length > 0,
      hasInvalidItems: unavailableLines.length > 0,
      availableDeliveryMethodIds,
      availablePaymentMethodIds,
    }),
    [items.length, unavailableLines.length],
  );

  const allErrors = useMemo(
    () => validateCheckoutValues(values, validationContext),
    [values, validationContext],
  );

  const visibleErrors = useMemo<CheckoutErrors>(() => {
    const visible: CheckoutErrors = {};

    if (allErrors.cart) visible.cart = allErrors.cart;
    if (allErrors.items) visible.items = allErrors.items;

    for (const field of focusableCheckoutFields) {
      if ((submitAttempted || touched[field]) && allErrors[field]) {
        visible[field] = allErrors[field];
      }
    }

    return visible;
  }, [allErrors, submitAttempted, touched]);

  const handleFieldChange = useCallback(
    (field: CheckoutFormField, value: string) => {
      setValues((current) => ({ ...current, [field]: value }));
      if (submissionState !== "idle") setSubmissionState("idle");
    },
    [submissionState],
  );

  const handleFieldBlur = useCallback((field: CheckoutFormField) => {
    setTouched((current) =>
      current[field] ? current : { ...current, [field]: true },
    );
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionState === "awaiting-integration") return;

    setSubmitAttempted(true);

    const firstInvalidField = focusableCheckoutFields.find(
      (field) => allErrors[field],
    );
    const focusTarget = allErrors.items
      ? "checkout-items-alert"
      : firstInvalidField
        ? `checkout-${firstInvalidField}`
        : null;

    if (focusTarget) {
      setSubmissionState("invalid");
      document.getElementById(focusTarget)?.focus();
      return;
    }

    setSubmissionState("awaiting-integration");
  };

  useEffect(() => {
    const target = submitRef.current;
    if (
      !isHydrated ||
      items.length === 0 ||
      !target ||
      typeof IntersectionObserver === "undefined"
    ) {
      setShowStickyAction(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyAction(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [isHydrated, items.length]);

  if (!isHydrated) return <CheckoutLoadingState />;

  if (items.length === 0) {
    return (
      <>
        <CheckoutHeader itemCount={0} />
        <Container>
          <CheckoutEmptyState />
        </Container>
      </>
    );
  }

  return (
    <>
      <CheckoutHeader itemCount={itemCount} />

      <Container className="pb-28 lg:pb-16">
        <form id="checkout-form" noValidate onSubmit={handleSubmit}>
          <div className="grid gap-8 pt-8 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-10">
            <div className="space-y-6">
              <AnimatePresence initial={false}>
                {unavailableLines.length > 0 ? (
                  <motion.div
                    id="checkout-items-alert"
                    tabIndex={-1}
                    role="alert"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.26 }}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange/30 bg-orange/10 px-4 py-4"
                  >
                    <p className="text-xs font-semibold leading-6 text-forest">
                      بعض منتجات السلة لم تعد متاحة. راجع السلة قبل المتابعة.
                    </p>
                    <Link
                      href={routes.store.cart}
                      className="text-xs font-bold text-forest underline"
                    >
                      تعديل السلة
                    </Link>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <ContactInformationForm
                values={values}
                errors={visibleErrors}
                index={0}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
              />

              <ShippingAddressForm
                values={values}
                errors={visibleErrors}
                index={1}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
              />

              <DeliveryMethodSelector
                methods={deliveryMethods}
                selectedId={values.deliveryMethod}
                error={visibleErrors.deliveryMethod}
                index={2}
                onSelect={(id) => handleFieldChange("deliveryMethod", id)}
              />

              <PaymentMethodSelector
                methods={paymentMethods}
                selectedId={values.paymentMethod}
                error={visibleErrors.paymentMethod}
                index={3}
                onSelect={(id) => handleFieldChange("paymentMethod", id)}
              />

              <OrderNotes
                value={values.notes}
                error={visibleErrors.notes}
                index={4}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
              />

              <div
                ref={submitRef}
                className="rounded-3xl border border-forest/10 bg-white p-5 shadow-[0_18px_50px_-36px_rgba(36,75,60,0.45)] sm:p-6"
              >
                <CheckoutSubmitButton state={submissionState} />

                <div
                  id="checkout-submission-status"
                  aria-live="polite"
                  className="mt-4 text-center text-xs leading-6 text-charcoal/55"
                >
                  <p className="flex items-center justify-center gap-1.5">
                    <InfoIcon className="h-4 w-4 shrink-0 text-orange" />
                    إرسال الطلب غير متاح حالياً حتى يتم تفعيل الشحن والدفع.
                  </p>

                  <AnimatePresence initial={false}>
                    {submissionState === "invalid" ? (
                      <motion.p
                        key="invalid"
                        role="alert"
                        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
                        className="mt-1.5 font-semibold text-orange"
                      >
                        يرجى تصحيح الحقول المحددة قبل المتابعة.
                      </motion.p>
                    ) : null}

                    {submissionState === "awaiting-integration" ? (
                      <motion.p
                        key="awaiting"
                        role="status"
                        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
                        className="mt-1.5 font-semibold text-forest"
                      >
                        تم التحقق من بياناتك، لكن إرسال الطلب غير متاح بعد. لم يتم
                        إنشاء طلب أو خصم أي مبلغ.
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <OrderSummary items={items} totals={totals} index={5} />
          </div>
        </form>
      </Container>

      <AnimatePresence>
        {showStickyAction ? (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/10 bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_40px_-24px_rgba(36,75,60,0.5)] backdrop-blur lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
              <span className="text-sm font-bold text-forest">
                {formatCartCurrency(totals.total, totals.currency)}
              </span>
              <CheckoutSubmitButton
                state={submissionState}
                formId="checkout-form"
                variant="sticky"
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
