import { useNavigation } from "react-router";

export function useBusy(method: "GET" | "POST"): boolean {
  const { state, formMethod } = useNavigation();

  return state !== "idle" && formMethod === method;
}
