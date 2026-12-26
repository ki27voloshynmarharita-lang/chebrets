import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "./store";
import { isDark, themeToggled } from "./theme";

export function ThemeToggle() {
  const dispatch = useDispatch();
  const isDarkNow = useSelector(({ theme }: RootState) => isDark(theme));

  return (
    <button
      type="button"
      aria-label={isDarkNow ? "Увімкнути світлу тему" : "Увімкнути темну тему"}
      onClick={() => dispatch(themeToggled())}
      className="grid size-11 place-items-center rounded-full transition-colors hover:bg-tint"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="currentColor">
        {isDarkNow ? (
          <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm-1-6h2v3h-2V1Zm0 19h2v3h-2v-3ZM1 11h3v2H1v-2Zm19 0h3v2h-3v-2ZM4.2 2.8l2.1 2.1-1.4 1.4-2.1-2.1 1.4-1.4Zm14.9 14.9 2.1 2.1-1.4 1.4-2.1-2.1 1.4-1.4Zm2.1-13.5-2.1 2.1-1.4-1.4 2.1-2.1 1.4 1.4ZM6.3 19.1l-2.1 2.1-1.4-1.4 2.1-2.1 1.4 1.4Z" />
        ) : (
          <path d="M20.6 14.6A9 9 0 0 1 9.4 3.4a9 9 0 1 0 11.2 11.2Z" />
        )}
      </svg>
    </button>
  );
}
