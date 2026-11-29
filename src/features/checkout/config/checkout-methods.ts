export interface CheckoutMethod {
  id: string;
  label: string;
  description: string;
  fee?: number;
  available?: boolean;
}

export const deliveryMethods: readonly CheckoutMethod[] = [];

export const paymentMethods: readonly CheckoutMethod[] = [];

export function getAvailableMethodIds(
  methods: readonly CheckoutMethod[],
): string[] {
  return methods
    .filter((method) => method.available !== false)
    .map((method) => method.id);
}
