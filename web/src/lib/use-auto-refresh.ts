import { useEffect } from "react";
import { useRevalidator } from "react-router";

const REFRESH_MS = 20_000;

export function useAutoRefresh(isEnabled: boolean): void {
  const { revalidate } = useRevalidator();

  useEffect(() => {
    if (!isEnabled) {
      return;
    }

    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void revalidate();
      }
    }, REFRESH_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, [isEnabled, revalidate]);
}
