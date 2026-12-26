import { describe, expect, it } from "vitest";

import { seatingIssue, slotsOf } from "../src/seating-time.js";

const NOW = { date: "2030-05-10", time: "12:00" };

const seating = (startTime: string, durationMinutes: number, date = "2030-05-11") => ({ date, startTime, durationMinutes });

const sharesSlot = (first: string[], second: string[]) => first.some((slot) => second.includes(slot));

describe("слоти, які займає бронювання", () => {
  it("покривають увесь час візиту без кінцевої межі", () => {
    expect(slotsOf(seating("18:30", 90))).toEqual(["18:30", "19:00", "19:30"]);
  });

  it("не перетинаються в суміжних бронюваннях", () => {
    const evening = slotsOf(seating("18:00", 120));

    expect(sharesSlot(evening, slotsOf(seating("20:00", 60)))).toBe(false);
    expect(sharesSlot(evening, slotsOf(seating("17:00", 60)))).toBe(false);
  });

  it.each([
    ["накладання на початку", "17:30", 60],
    ["накладання в кінці", "19:30", 60],
    ["бронювання всередині", "18:30", 60],
    ["бронювання, що охоплює інше", "17:00", 180],
  ])("перетинаються, коли є %s", (_case, startTime, durationMinutes) => {
    expect(sharesSlot(slotsOf(seating("18:00", 120)), slotsOf(seating(startTime, durationMinutes)))).toBe(true);
  });
});

describe("допустимий час візиту", () => {
  it.each([
    ["від самого відкриття", seating("10:00", 60)],
    ["до самого закриття", seating("20:00", 120)],
    ["сьогодні через пів години", seating("12:30", 60, "2030-05-10")],
    ["в останній день періоду", seating("18:00", 60, "2030-06-09")],
  ])("приймає візит %s", (_case, request) => {
    expect(seatingIssue(request, NOW)).toBeNull();
  });

  it.each([
    ["до відкриття", seating("09:30", 60), "startTime"],
    ["після закриття", seating("20:30", 120), "durationMinutes"],
    ["не на початку слота", seating("18:15", 60), "startTime"],
    ["у минулому дні", seating("18:00", 60, "2030-05-09"), "date"],
    ["сьогодні в час, що вже настав", seating("12:00", 60, "2030-05-10"), "startTime"],
    ["далі ніж за 30 днів", seating("18:00", 60, "2030-06-10"), "date"],
  ])("відхиляє візит %s", (_case, request, field) => {
    expect(seatingIssue(request, NOW)?.field).toBe(field);
  });
});
