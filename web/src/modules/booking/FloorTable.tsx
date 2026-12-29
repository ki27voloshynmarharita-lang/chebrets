import type { TableOffer } from "@chebrets/contracts";

import { countOf } from "../../lib";

import { PLAN_VIEW, type SpotLayout } from "./floor-layout";
import { SEAT_FORMS, ZONE_LABELS } from "./labels";
import { chairsFor, tableSize } from "./table-shape";

const BOX = { width: 170, height: 140 };
const NAME_LIMIT = 10;

const percent = (part: number, whole: number) => `${(part / whole) * 100}%`;

function boxStyle({ x, y }: SpotLayout) {
  return {
    left: percent(x - BOX.width / 2 - PLAN_VIEW.x, PLAN_VIEW.width),
    top: percent(y - BOX.height / 2 - PLAN_VIEW.y, PLAN_VIEW.height),
    width: percent(BOX.width, PLAN_VIEW.width),
  };
}

const FREE = {
  chair: "fill-leaf-tint stroke-leaf group-has-checked:fill-leaf",
  top: "fill-card stroke-leaf group-has-checked:fill-leaf",
  text: "fill-ink group-has-checked:fill-on-leaf",
};

const BUSY = { chair: "fill-line stroke-edge", top: "fill-tint stroke-edge", text: "fill-muted" };

interface FloorTableProps {
  offer: TableOffer;
  layout: SpotLayout;
  isDefault: boolean;
}

export function FloorTable({ offer: { id, label, seats, zone, isFree }, layout, isDefault }: FloorTableProps) {
  const tone = isFree ? FREE : BUSY;
  const size = tableSize(seats);
  const name = label.length > NAME_LIMIT ? `${label.slice(0, NAME_LIMIT)}…` : label;

  return (
    <label className="group pointer-events-none absolute" style={boxStyle(layout)}>
      <input type="radio" name="tableId" value={id} disabled={!isFree} defaultChecked={isDefault} className="sr-only" />
      <span className="sr-only">
        {label}, {ZONE_LABELS[zone]}, {countOf(seats, SEAT_FORMS)}
        {!isFree && ", зайнято"}
      </span>
      <svg viewBox={`${-BOX.width / 2} ${-BOX.height / 2} ${BOX.width} ${BOX.height}`} aria-hidden="true" className="w-full">
        <g className={isFree ? "pointer-events-auto cursor-pointer" : "pointer-events-auto"}>
          {chairsFor(seats, layout).map(({ x, y, angle }) => (
            <g key={`${x}:${y}`} transform={`translate(${x} ${y}) rotate(${angle})`} className={tone.chair}>
              <rect x="-9" y="-12" width="18" height="24" rx="6" strokeWidth="1.6" />
            </g>
          ))}
          <ellipse {...size} strokeWidth="3" className={tone.top} />
          <ellipse
            rx={size.rx + 6}
            ry={size.ry + 6}
            strokeWidth="4"
            className="fill-none stroke-transparent group-has-focus-visible:stroke-bloom"
          />
          <text y="-1" textAnchor="middle" className={`text-[13px] font-bold ${tone.text}`}>
            {name}
          </text>
          <text y="14" textAnchor="middle" className={`text-[11px] ${tone.text}`}>
            {isFree ? countOf(seats, SEAT_FORMS) : "зайнято"}
          </text>
        </g>
      </svg>
    </label>
  );
}
