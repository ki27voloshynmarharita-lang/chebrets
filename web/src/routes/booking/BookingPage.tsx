import { useLoaderData } from "react-router";

import { useBusy } from "../../lib";
import { VisitForm } from "../../modules/booking";
import { Deferred, PageHeading, Skeleton } from "../../ui";

import { BookingForm } from "./BookingForm";
import type { loader } from "./loader";

export function BookingPage() {
  const { search, offers } = useLoaderData<typeof loader>();
  const isBusy = useBusy("GET");
  const { visit } = search;

  return (
    <>
      <PageHeading title="Бронювання столика" lead="Вкажіть, коли й скільки вас буде, а ми покажемо вільні столики." />
      <VisitForm values={search.values} problem={search.problem} isBusy={isBusy} />
      {visit && offers && (
        <Deferred resolve={offers} fallback={<Skeleton label="Шукаю вільні столики" />}>
          {(found) => <BookingForm visit={visit} offers={found} />}
        </Deferred>
      )}
    </>
  );
}
