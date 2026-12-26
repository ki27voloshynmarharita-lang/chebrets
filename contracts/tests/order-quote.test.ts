import { describe, expect, it } from "vitest";

import { quoteOrder } from "../src/order-quote.js";

describe("сума замовлення", () => {
  it("складається з цін, помножених на кількість", () => {
    const lines = [
      { price: 18_550, quantity: 2 },
      { price: 9_005, quantity: 3 },
    ];

    expect(quoteOrder(lines, "pickup")).toEqual({ subtotal: 64_115, deliveryFee: 0, total: 64_115 });
  });

  it("за доставку додає 70 грн, якщо страв менше ніж на 800 грн", () => {
    expect(quoteOrder([{ price: 79_999, quantity: 1 }], "delivery")).toEqual({
      subtotal: 79_999,
      deliveryFee: 7_000,
      total: 86_999,
    });
  });

  it("доставка безкоштовна рівно від 800 грн", () => {
    expect(quoteOrder([{ price: 40_000, quantity: 2 }], "delivery")).toEqual({
      subtotal: 80_000,
      deliveryFee: 0,
      total: 80_000,
    });
  });

  it("порожній кошик нічого не коштує навіть із доставкою", () => {
    expect(quoteOrder([], "delivery").total).toBe(0);
  });
});
