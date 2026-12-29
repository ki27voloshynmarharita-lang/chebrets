import { SPOT_IDS, type TableOffer } from "@chebrets/contracts";

import { EmptyNote } from "../../ui";

import { SPOT_LAYOUT } from "./floor-layout";
import { FloorPlan, type PlacedOffer } from "./FloorPlan";
import { TableCard } from "./TableCard";

interface TablePickerProps {
  offers: TableOffer[];
  selectedId?: string | undefined;
}

const spotOf = ({ spot }: TableOffer) => (spot ? SPOT_LAYOUT[spot] : undefined);

const spotOrder = ({ offer }: PlacedOffer) => SPOT_IDS.findIndex((spot) => spot === offer.spot);

function placedOnPlan(offers: TableOffer[]): PlacedOffer[] {
  return offers
    .flatMap((offer) => {
      const layout = spotOf(offer);

      return layout ? [{ offer, layout }] : [];
    })
    .toSorted((first, second) => spotOrder(first) - spotOrder(second));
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

  const rest = offers.filter((offer) => !spotOf(offer));

  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 font-display text-3xl font-semibold">Оберіть столик на плані</legend>
      <FloorPlan placed={placedOnPlan(offers)} defaultId={firstFree.id} />
      {rest.length > 0 && (
        <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
          {rest.map((offer) => (
            <li key={offer.id} className="min-w-0">
              <TableCard offer={offer} isDefault={offer.id === firstFree.id} />
            </li>
          ))}
        </ul>
      )}
    </fieldset>
  );
}
