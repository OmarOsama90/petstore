"use client";

import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { CheckoutFormField } from "../../utils";

interface FieldBaseProps {
  name: CheckoutFormField;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  containerClassName?: string;
}

const inputClasses =
  "w-full rounded-2xl border bg-white px-4 text-sm text-charcoal outline-none transition-all duration-200 placeholder:text-charcoal/35 focus:border-forest focus:ring-2 focus:ring-forest/15";

function errorClasses(error?: string) {
  return error
    ? "border-orange bg-orange/5 focus:border-orange focus:ring-orange/15"
    : "border-forest/15 hover:border-sage";
}

export interface CheckoutFieldProps
  extends FieldBaseProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "name"> {}

export function CheckoutField({
  name,
  label,
  error,
  hint,
  required = false,
  containerClassName,
  className,
  ...props
}: CheckoutFieldProps) {
  const prefersReducedMotion = useReducedMotion();
  const id = `checkout-${name}`;

  return (
    <div className={containerClassName}>
      <label htmlFor={id} className="mb-2 flex flex-wrap items-center gap-1.5 text-sm font-semibold text-forest">
        {label}
        {required ? <span className="text-orange" aria-hidden="true">*</span> : null}
        {!required ? (
          <span className="text-xs font-normal text-charcoal/40">(اختياري)</span>
        ) : null}
      </label>

      <input
        {...props}
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`${inputClasses} h-12 ${errorClasses(error)} ${className ?? ""}`}
      />

      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-charcoal/50">
          {hint}
        </p>
      ) : null}

      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            className="mt-1.5 text-xs font-medium text-orange"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export interface CheckoutTextAreaFieldProps
  extends FieldBaseProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id" | "name"> {
  currentLength: number;
  limit: number;
}

export function CheckoutTextAreaField({
  name,
  label,
  error,
  hint,
  required = false,
  containerClassName,
  className,
  currentLength,
  limit,
  ...props
}: CheckoutTextAreaFieldProps) {
  const prefersReducedMotion = useReducedMotion();
  const id = `checkout-${name}`;

  return (
    <div className={containerClassName}>
      <label htmlFor={id} className="mb-2 flex flex-wrap items-center gap-1.5 text-sm font-semibold text-forest">
        {label}
        {required ? <span className="text-orange" aria-hidden="true">*</span> : null}
        {!required ? (
          <span className="text-xs font-normal text-charcoal/40">(اختياري)</span>
        ) : null}
      </label>

      <textarea
        {...props}
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`${inputClasses} min-h-28 py-3 ${errorClasses(error)} ${className ?? ""}`}
      />

      <div className="mt-1.5 flex items-start justify-between gap-4">
        <div>
          {hint && !error ? (
            <p id={`${id}-hint`} className="text-xs text-charcoal/50">
              {hint}
            </p>
          ) : null}
          <AnimatePresence initial={false}>
            {error ? (
              <motion.p
                id={`${id}-error`}
                role="alert"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                className="text-xs font-medium text-orange"
              >
                {error}
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>
        <span className="shrink-0 text-xs text-charcoal/40">
          {currentLength}/{limit}
        </span>
      </div>
    </div>
  );
}
