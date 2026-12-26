import { describe, expect, it } from "vitest";

import { restaurantClock } from "../src/restaurant-clock.js";

describe("час закладу", () => {
  it.each([
    ["взимку випереджає UTC на 2 години", "2030-01-15T21:59:00Z", { date: "2030-01-15", time: "23:59" }],
    ["влітку випереджає UTC на 3 години", "2030-07-15T21:00:00Z", { date: "2030-07-16", time: "00:00" }],
  ])("%s", (_case, instant, expected) => {
    expect(restaurantClock(new Date(instant))).toEqual(expected);
  });
});
