import type { TableOffer } from "@chebrets/contracts";

import { countOf } from "../../lib";
import { EmptyNote } from "../../ui";

import { SEAT_FORMS, ZONE_LABELS } from "./labels";
import { TableGlyph } from "./TableGlyph";

interface TablePickerProps {
  offers: TableOffer[];
  selectedId?: string | undefined;
}

export function TablePicker({ offers, selectedId }: TablePickerProps) {
  const firstFree = offers.find(({ id, isFree }) => isFree && (!selectedId || id === selectedId)) ?? offers.find(({ isFree }) => isFree);

  if (!firstFree) {
    return (
      <EmptyNote title="На цей час вільних столиків немає">
        <p className="text-muted">Спробуйте інший час, дату або меншу кількість гостей.</p>
      </EmptyNote>
    );
  }

  return (
    <fieldset>
      <legend className="mb-3 font-display text-3xl font-semibold">Оберіть столик</legend>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {offers.map(({ id, label, seats, zone, isFree }) => (
          <li key={id} className="min-w-0">
            <label className="grid h-full justify-items-center gap-1 rounded-2xl border-2 border-line bg-card p-4 text-center transition-colors has-checked:border-leaf has-checked:bg-leaf-tint has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-bloom has-disabled:bg-tint has-disabled:text-muted has-enabled:hover:border-leaf">
              <input type="radio" name="tableId" value={id} disabled={!isFree} defaultChecked={id === firstFree.id} className="sr-only" />
              <TableGlyph seats={seats} />
              <span className="font-semibold">{label}</span>
              <span className="text-base">
                {ZONE_LABELS[zone]}, {countOf(seats, SEAT_FORMS)}
              </span>
              {!isFree && <span className="text-base font-semibold">Зайнято</span>}
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
