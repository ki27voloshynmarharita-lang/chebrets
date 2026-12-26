import { type Booking, bookingMoves, type BookingStatus, type Role } from "@chebrets/contracts";
import { useFetcher } from "react-router";

import type { FormProblem } from "../../lib";
import { ConfirmAction, FormShell, SubmitButton } from "../../ui";

import { BOOKING_MOVE_LABELS } from "./labels";

type ForwardStatus = keyof typeof BOOKING_MOVE_LABELS;

const isForward = (status: BookingStatus): status is ForwardStatus => status in BOOKING_MOVE_LABELS;

export function BookingMoves({ booking, role }: { booking: Booking; role: Role }) {
  const fetcher = useFetcher<FormProblem | null>();
  const moves = bookingMoves(booking.status, role);

  return (
    <>
      <fetcher.Form method="post">
        <FormShell problem={fetcher.data} isBusy={fetcher.state !== "idle"}>
          <input type="hidden" name="id" value={booking.id} />
          <div className="flex flex-wrap gap-3">
            {moves.filter(isForward).map((status) => (
              <SubmitButton key={status} size="small" tone={status === "missed" ? "quiet" : "leaf"} name="status" value={status}>
                {BOOKING_MOVE_LABELS[status]}
              </SubmitButton>
            ))}
          </div>
        </FormShell>
      </fetcher.Form>
      {moves.includes("cancelled") && (
        <ConfirmAction
          trigger="Скасувати"
          question="Скасувати бронювання?"
          details="Столик одразу стане доступним для інших гостей."
          values={{ id: booking.id, status: "cancelled" }}
        />
      )}
    </>
  );
}
