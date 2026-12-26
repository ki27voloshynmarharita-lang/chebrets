import { Form, useActionData, useLoaderData } from "react-router";

import { formatDate, useBusy } from "../../lib";
import { TablePicker, VisitForm, VisitInputs } from "../../modules/booking";
import { Deferred, FormShell, PageHeading, Skeleton, SubmitButton } from "../../ui";

import type { action } from "./action";
import type { loader } from "./loader";

export function MyBookingPage() {
  const { booking, search, offers } = useLoaderData<typeof loader>();
  const problem = useActionData<typeof action>();
  const isSearching = useBusy("GET");
  const isSaving = useBusy("POST");
  const { visit } = search;

  return (
    <>
      <PageHeading title="Перенести візит" lead={`Зараз: ${formatDate(booking.date)}, ${booking.startTime}, ${booking.table.label}`} />
      <VisitForm values={search.values} problem={search.problem} isBusy={isSearching} />
      {visit && offers && (
        <Form method="post" className="mt-10">
          <FormShell problem={problem} isBusy={isSaving}>
            <VisitInputs visit={visit} />
            <Deferred resolve={offers} fallback={<Skeleton label="Шукаю вільні столики" />}>
              {(found) => (
                <>
                  <TablePicker offers={found} selectedId={booking.table.id} />
                  {found.some(({ isFree }) => isFree) && (
                    <div className="mt-8">
                      <SubmitButton>Перенести сюди</SubmitButton>
                    </div>
                  )}
                </>
              )}
            </Deferred>
          </FormShell>
        </Form>
      )}
    </>
  );
}
