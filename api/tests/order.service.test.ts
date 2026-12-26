import type { Dish, OrderInput, Viewer } from "@chebrets/contracts";
import { beforeEach, describe, expect, it } from "vitest";

import { createOrderService, type OrderService } from "../src/modules/order/order.service.js";

import { fakeOrders } from "./fakes/orders.js";

const GUEST: Viewer = { id: "guest-1", role: "guest" };
const OTHER_GUEST: Viewer = { id: "guest-2", role: "guest" };
const STAFF: Viewer = { id: "staff-1", role: "staff" };

const dish = (id: string, price: number, isAvailable = true): Dish => ({
  id,
  title: `Страва ${id}`,
  description: "",
  categoryId: "category",
  price,
  weightGrams: 300,
  diets: [],
  isAvailable,
  photoUrl: null,
});

const input = (changes: Partial<OrderInput> = {}): OrderInput => ({
  requestId: "request-1",
  lines: [
    { dishId: "soup", quantity: 2 },
    { dishId: "tea", quantity: 1 },
  ],
  fulfilment: "delivery",
  address: "Вигадана вулиця, 1",
  contactName: "Тест Тестенко",
  contactPhone: "+380500000000",
  comment: "",
  expectedTotal: 42_000,
  ...changes,
});

const withCode = (failureCode: string) => expect.objectContaining({ failureCode }) as unknown;

let menu: Dish[];
let service: OrderService;

beforeEach(() => {
  menu = [dish("soup", 15_000), dish("tea", 5_000), dish("cake", 9_000, false)];
  service = createOrderService({
    orders: fakeOrders(),
    findDishes: (ids) => Promise.resolve(menu.filter(({ id }) => ids.includes(id))),
  });
});

describe("оформлення замовлення", () => {
  it("рахує суму за цінами меню й зберігає їх у замовленні", async () => {
    const order = await service.place(GUEST, input());

    expect(order).toMatchObject({ subtotal: 35_000, deliveryFee: 7_000, total: 42_000, status: "placed" });
    expect(order.lines).toEqual([
      { dishId: "soup", title: "Страва soup", price: 15_000, quantity: 2 },
      { dishId: "tea", title: "Страва tea", price: 5_000, quantity: 1 },
    ]);
  });

  it("не приймається, якщо гість бачив іншу суму", async () => {
    await expect(service.place(GUEST, input({ expectedTotal: 41_999 }))).rejects.toEqual(withCode("PRICE_CHANGED"));
  });

  it.each([
    ["якої немає в наявності", "cake"],
    ["якої вже немає в меню", "removed"],
  ])("не приймається зі стравою, %s", async (_case, dishId) => {
    const order = input({ lines: [{ dishId, quantity: 1 }], fulfilment: "pickup", expectedTotal: 9_000 });

    await expect(service.place(GUEST, order)).rejects.toEqual(withCode("CONFLICT"));
  });

  it("повторний запит повертає те саме замовлення, навіть якщо ціна вже інша", async () => {
    const first = await service.place(GUEST, input());

    menu = [dish("soup", 99_000), dish("tea", 5_000)];

    await expect(service.place(GUEST, input())).resolves.toEqual(first);
  });

  it("однаковий ключ запиту в різних гостей не змішує їхні замовлення", async () => {
    const first = await service.place(GUEST, input());
    const second = await service.place(OTHER_GUEST, input());

    expect(second.id).not.toBe(first.id);
  });
});

describe("доступ до замовлення", () => {
  it("чуже замовлення гість не бачить і не скасовує, персонал бачить", async () => {
    const { id } = await service.place(GUEST, input());

    await expect(service.find(OTHER_GUEST, id)).rejects.toEqual(withCode("NOT_FOUND"));
    await expect(service.changeStatus(OTHER_GUEST, id, "cancelled")).rejects.toEqual(withCode("NOT_FOUND"));
    await expect(service.find(STAFF, id)).resolves.toMatchObject({ id });
  });

  it("гість не може просувати замовлення замість персоналу", async () => {
    const { id } = await service.place(GUEST, input());

    await expect(service.changeStatus(GUEST, id, "cooking")).rejects.toEqual(withCode("FORBIDDEN"));
  });

  it("персонал не може перескочити крок", async () => {
    const { id } = await service.place(GUEST, input());

    await expect(service.changeStatus(STAFF, id, "ready")).rejects.toEqual(withCode("CONFLICT"));
    await expect(service.changeStatus(STAFF, id, "cooking")).resolves.toMatchObject({ status: "cooking" });
  });
});
