import { describe, expect, it } from "vitest";

import { orderInputSchema } from "../src/order.js";

const DISH = "a".repeat(24);

const input = (changes: object) => ({
  requestId: "3f1c0a52-7a0e-4f0e-9a51-0c6f1d6c2a11",
  lines: [{ dishId: DISH, quantity: 1 }],
  fulfilment: "pickup",
  address: "",
  contactName: "Тест Тестенко",
  contactPhone: "+380500000000",
  comment: "",
  expectedTotal: 100,
  ...changes,
});

const failedFields = (changes: object) => orderInputSchema.safeParse(input(changes)).error?.issues.map(({ path }) => path.join("."));

describe("дані замовлення", () => {
  it("адреса обовʼязкова лише для доставки", () => {
    expect(failedFields({ fulfilment: "pickup" })).toBeUndefined();
    expect(failedFields({ fulfilment: "delivery" })).toEqual(["address"]);
  });

  it("одна страва не може бути у двох рядках", () => {
    const line = { dishId: DISH, quantity: 1 };

    expect(failedFields({ lines: [line, line] })).toEqual(["lines"]);
  });

  it.each([0, 21, 1.5])("кількість %s неприпустима", (quantity) => {
    expect(failedFields({ lines: [{ dishId: DISH, quantity }] })).toEqual(["lines.0.quantity"]);
  });
});
