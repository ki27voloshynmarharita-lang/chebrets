import type { SpotLayout } from "./floor-layout";

const CHAIR_GAP = 15;
const ROW_STEP = 38;
const MAX_ROW_CHAIRS = 4;
const MAX_ROUND_CHAIRS = 4;
const FULL_TURN = 360;

export interface Chair {
  x: number;
  y: number;
  angle: number;
}

export interface Size {
  rx: number;
  ry: number;
}

const SIZES = [
  { seats: 1, rx: 23, ry: 23 },
  { seats: 2, rx: 30, ry: 30 },
  { seats: 4, rx: 36, ry: 36 },
];

export function tableSize(seats: number): Size {
  return SIZES.find((size) => seats <= size.seats) ?? { rx: 62, ry: 30 };
}

function chairAt(angle: number, { rx, ry }: Size): Chair {
  const radians = (angle * Math.PI) / (FULL_TURN / 2);

  return { x: Math.cos(radians) * (rx + CHAIR_GAP), y: Math.sin(radians) * (ry + CHAIR_GAP), angle };
}

function chairRow(count: number, angle: number, { ry }: Size): Chair[] {
  const start = -((count - 1) * ROW_STEP) / 2;
  const side = Math.sign(angle);

  return Array.from({ length: count }, (_, index) => ({ x: start + index * ROW_STEP, y: side * (ry + CHAIR_GAP), angle }));
}

export function chairsFor(seats: number, { seating, turn = 0 }: SpotLayout): Chair[] {
  const size = tableSize(seats);

  if (seating === "bare") {
    return [];
  }
  if (seating === "booth") {
    return [-125, -90, -55].slice(0, seats).map((angle) => chairAt(angle, size));
  }
  if (seats > MAX_ROUND_CHAIRS) {
    const top = Math.min(Math.ceil(seats / 2), MAX_ROW_CHAIRS);
    const bottom = Math.min(Math.floor(seats / 2), MAX_ROW_CHAIRS);

    return [...chairRow(top, -90, size), ...chairRow(bottom, 90, size)];
  }

  return Array.from({ length: seats }, (_, index) => chairAt(turn + (index * FULL_TURN) / seats, size));
}
