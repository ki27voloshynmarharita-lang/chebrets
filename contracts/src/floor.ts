import type { Zone } from "./table.js";

export const ZONE_SPOTS = {
  hall: ["bay", "window", "centre", "sofa", "booth", "doorway", "aisle"],
  terrace: ["deck-top", "deck-middle", "deck-bottom", "deck-side"],
  bar: ["counter", "counter-end"],
} as const satisfies Record<Zone, readonly string[]>;

export type SpotId = (typeof ZONE_SPOTS)[Zone][number];

export const SPOT_IDS: readonly SpotId[] = [...ZONE_SPOTS.hall, ...ZONE_SPOTS.terrace, ...ZONE_SPOTS.bar];

interface Placeable {
  label: string;
  zone: Zone;
  spot?: SpotId | null | undefined;
}

export function isSpotInZone(spot: SpotId, zone: Zone): boolean {
  const spots: readonly SpotId[] = ZONE_SPOTS[zone];

  return spots.includes(spot);
}

export function placeTables<Item extends Placeable>(tables: readonly Item[]): (Item & { spot: SpotId | null })[] {
  const taken = new Set(tables.map(({ spot }) => spot));
  const left = (zone: Zone): SpotId[] => ZONE_SPOTS[zone].filter((spot) => !taken.has(spot));
  const free = { hall: left("hall"), terrace: left("terrace"), bar: left("bar") };
  const ordered = tables.toSorted((first, second) => first.label.localeCompare(second.label, "uk", { numeric: true }));

  return ordered.map((table) => ({ ...table, spot: table.spot ?? free[table.zone].shift() ?? null }));
}
