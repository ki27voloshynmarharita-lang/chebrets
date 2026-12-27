import { type SpotId, ZONE_SPOTS, type Zone } from "@chebrets/contracts";

import { ZONE_LABELS } from "./labels";

export interface SpotLayout {
  x: number;
  y: number;
  seating: "chairs" | "booth" | "bare";
  turn?: number;
}

export const PLAN_VIEW = { x: 40, y: 30, width: 910, height: 545 };

export const SPOT_LAYOUT: Record<SpotId, SpotLayout> = {
  bay: { x: 301, y: 106, seating: "chairs" },
  window: { x: 142, y: 206, seating: "chairs", turn: 90 },
  centre: { x: 318, y: 244, seating: "chairs", turn: 45 },
  sofa: { x: 423, y: 360, seating: "bare" },
  booth: { x: 288, y: 524, seating: "booth" },
  doorway: { x: 170, y: 332, seating: "chairs" },
  aisle: { x: 405, y: 170, seating: "chairs", turn: 90 },
  "deck-top": { x: 760, y: 188, seating: "chairs", turn: -20 },
  "deck-middle": { x: 806, y: 314, seating: "chairs" },
  "deck-bottom": { x: 764, y: 462, seating: "chairs" },
  "deck-side": { x: 722, y: 254, seating: "chairs" },
  counter: { x: 508, y: 446, seating: "bare" },
  "counter-end": { x: 590, y: 322, seating: "bare" },
};

const SPOT_NAMES: Record<SpotId, string> = {
  bay: "еркер",
  window: "біля вікна",
  centre: "посередині",
  sofa: "диван біля кухні",
  booth: "напівкруглий диван",
  doorway: "біля входу",
  aisle: "біля еркера",
  "deck-top": "дальній край",
  "deck-middle": "посередині",
  "deck-bottom": "ближній край",
  "deck-side": "біля дверей",
  counter: "біля стійки",
  "counter-end": "край стійки",
};

export const SPOT_CHOICES = Object.entries(ZONE_SPOTS).flatMap(([zone, spots]) =>
  spots.map((value) => ({ value, label: `${ZONE_LABELS[zone as Zone]}: ${SPOT_NAMES[value]}` })),
);
