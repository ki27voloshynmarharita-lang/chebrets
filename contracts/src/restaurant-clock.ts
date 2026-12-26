export interface RestaurantClock {
  date: string;
  time: string;
}

const kyivFormat = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Kyiv",
  dateStyle: "short",
  timeStyle: "short",
});

export function restaurantClock(now: Date): RestaurantClock {
  const formatted = kyivFormat.format(now);

  return { date: formatted.slice(0, 10), time: formatted.slice(11) };
}

export function addDays(date: string, days: number): string {
  const result = new Date(`${date}T00:00:00Z`);

  result.setUTCDate(result.getUTCDate() + days);

  return result.toISOString().slice(0, 10);
}
