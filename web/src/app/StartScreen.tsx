import { Sprig } from "../ui";

export function StartScreen() {
  return (
    <div role="status" className="grid min-h-dvh place-items-center">
      <Sprig className="h-32 animate-shimmer text-bloom" />
      <span className="sr-only">Завантаження</span>
    </div>
  );
}
