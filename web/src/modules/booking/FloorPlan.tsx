import type { TableOffer } from "@chebrets/contracts";

import { PLAN_VIEW, type SpotLayout } from "./floor-layout";
import { FloorFurniture } from "./FloorFurniture";
import { FloorRoom } from "./FloorRoom";
import { FloorTable } from "./FloorTable";

const LEGEND = [
  { text: "вільний", tone: "border-leaf bg-card" },
  { text: "обраний", tone: "border-leaf bg-leaf" },
  { text: "зайнятий", tone: "border-edge bg-tint" },
];

export interface PlacedOffer {
  offer: TableOffer;
  layout: SpotLayout;
}

export function FloorPlan({ placed, defaultId }: { placed: PlacedOffer[]; defaultId: string }) {
  return (
    <>
      <p className="mb-2 text-base text-muted md:hidden">Гортайте план убік, щоб побачити всю залу й терасу.</p>
      <div className="overflow-x-auto overflow-y-hidden rounded-2xl border border-line bg-paper p-2">
        <div className="relative min-w-[46rem]">
          <svg viewBox={`${PLAN_VIEW.x} ${PLAN_VIEW.y} ${PLAN_VIEW.width} ${PLAN_VIEW.height}`} aria-hidden="true" className="block w-full">
            <FloorRoom />
            <FloorFurniture />
          </svg>
          {placed.map(({ offer, layout }) => (
            <FloorTable key={offer.id} offer={offer} layout={layout} isDefault={offer.id === defaultId} />
          ))}
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-base">
        {LEGEND.map(({ text, tone }) => (
          <li key={text} className="flex items-center gap-2">
            <span aria-hidden="true" className={`size-4 rounded-full border-2 ${tone}`} />
            {text}
          </li>
        ))}
      </ul>
    </>
  );
}
