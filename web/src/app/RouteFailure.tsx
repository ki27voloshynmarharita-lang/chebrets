import { isRouteErrorResponse, useRevalidator, useRouteError } from "react-router";

import { failureMessage } from "../lib";
import { Button, ButtonLink, PageHeading } from "../ui";

const NOT_FOUND = 404;

export function RouteFailure() {
  const error = useRouteError();
  const { revalidate, state } = useRevalidator();

  if (isRouteErrorResponse(error) && error.status === NOT_FOUND) {
    return (
      <>
        <PageHeading title="Такої сторінки немає" lead="Можливо, запис видалено або в адресі помилка." />
        <ButtonLink to="/">На головну</ButtonLink>
      </>
    );
  }

  return (
    <div role="alert">
      <PageHeading title="Щось пішло не так" lead={failureMessage(error)} />
      <Button disabled={state === "loading"} onClick={() => void revalidate()}>
        Спробувати ще раз
      </Button>
    </div>
  );
}
