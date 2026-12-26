import { describe, expect, it } from "vitest";

import { bookingMoves, holdsTable } from "../src/booking-status.js";

describe("зміна статусу бронювання", () => {
  it("гість може лише скасувати візит, який ще не почався", () => {
    expect(bookingMoves("booked", "guest")).toEqual(["cancelled"]);
    expect(bookingMoves("seated", "guest")).toEqual([]);
  });

  it("персонал зустрічає гостей, скасовує бронювання або позначає неявку", () => {
    expect(bookingMoves("booked", "staff").toSorted()).toEqual(["cancelled", "missed", "seated"]);
    expect(bookingMoves("seated", "staff")).toEqual(["finished"]);
  });

  it.each(["finished", "cancelled", "missed"] as const)("статус %s остаточний і звільняє столик", (status) => {
    expect(bookingMoves(status, "staff")).toEqual([]);
    expect(holdsTable(status)).toBe(false);
  });

  it.each(["booked", "seated"] as const)("статус %s тримає столик", (status) => {
    expect(holdsTable(status)).toBe(true);
  });
});
