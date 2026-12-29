import type { TableOffer } from "@chebrets/contracts";

import { countOf } from "../../lib";

import { SEAT_FORMS, ZONE_LABELS } from "./labels";
import { TableGlyph } from "./TableGlyph";

export function TableCard({ offer: { id, label, seats, zone, isFree }, isDefault }: { offer: TableOffer; isDefault: boolean }) {
  return (
    <label className="grid h-full justify-items-center gap-1 rounded-2xl border-2 border-line bg-card p-4 text-center transition-colors has-checked:border-leaf has-checked:bg-leaf-tint has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-bloom has-disabled:bg-tint has-disabled:text-muted has-enabled:hover:border-leaf">
      <input type="radio" name="tableId" value={id} disabled={!isFree} defaultChecked={isDefault} className="sr-only" />
      <TableGlyph seats={seats} />
      <span className="font-semibold">{label}</span>
      <span className="text-base">
        {ZONE_LABELS[zone]}, {countOf(seats, SEAT_FORMS)}
      </span>
      {!isFree && <span className="text-base font-semibold">Зайнято</span>}
    </label>
  );
}
