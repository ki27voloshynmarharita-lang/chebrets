import { describe, expect, it } from "vitest";

import { orderMoves } from "../src/order-status.js";

describe("зміна статусу замовлення", () => {
  it("гість може скасувати замовлення, доки його не почали готувати", () => {
    expect(orderMoves("placed", "guest")).toEqual(["cancelled"]);
    expect(orderMoves("cooking", "guest")).toEqual([]);
  });

  it("персонал проводить замовлення кроками без пропусків", () => {
    expect(orderMoves("placed", "staff")).toContain("cooking");
    expect(orderMoves("placed", "staff")).not.toContain("ready");
    expect(orderMoves("cooking", "staff")).toContain("ready");
    expect(orderMoves("ready", "staff")).toEqual(["handed"]);
  });

  it("персонал може скасувати замовлення, доки воно не готове", () => {
    expect(orderMoves("cooking", "staff")).toContain("cancelled");
    expect(orderMoves("ready", "staff")).not.toContain("cancelled");
  });

  it.each(["handed", "cancelled"] as const)("статус %s остаточний", (status) => {
    expect(orderMoves(status, "staff")).toEqual([]);
  });
});
