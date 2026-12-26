import { useNavigation } from "react-router";

export function NavigationBar() {
  const { state } = useNavigation();

  if (state === "idle") {
    return null;
  }

  return (
    <div role="progressbar" aria-label="Завантаження сторінки" className="fixed inset-x-0 top-0 z-50 h-1 overflow-hidden bg-bloom-tint">
      <div className="h-full w-1/3 animate-loading bg-bloom" />
    </div>
  );
}
