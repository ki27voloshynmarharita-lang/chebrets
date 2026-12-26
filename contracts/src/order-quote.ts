export const FULFILMENTS = ["pickup", "delivery"] as const;

export type Fulfilment = (typeof FULFILMENTS)[number];

export const DELIVERY_FEE = 7_000;
export const FREE_DELIVERY_FROM = 80_000;

export interface PricedLine {
  price: number;
  quantity: number;
}

export interface OrderQuote {
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export function quoteOrder(lines: readonly PricedLine[], fulfilment: Fulfilment): OrderQuote {
  const subtotal = lines.reduce((sum, { price, quantity }) => sum + price * quantity, 0);
  const isFeeDue = fulfilment === "delivery" && subtotal > 0 && subtotal < FREE_DELIVERY_FROM;
  const deliveryFee = isFeeDue ? DELIVERY_FEE : 0;

  return { subtotal, deliveryFee, total: subtotal + deliveryFee };
}
