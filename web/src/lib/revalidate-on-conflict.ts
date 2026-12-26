import type { ShouldRevalidateFunction } from "react-router";

const CONFLICT = 409;

export const revalidateOnConflict: ShouldRevalidateFunction = (navigation) =>
  navigation.actionStatus === CONFLICT || navigation.defaultShouldRevalidate;
