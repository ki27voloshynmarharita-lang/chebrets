const TONES = {
  leaf: "bg-leaf text-on-leaf hover:bg-leaf-strong active:translate-y-px",
  quiet: "border border-edge bg-card text-ink hover:border-leaf hover:text-leaf active:bg-tint",
  bare: "text-leaf underline-offset-4 hover:underline active:text-leaf-strong",
  alarm: "border border-alarm bg-card text-alarm hover:bg-alarm-tint active:translate-y-px",
};

const SIZES = {
  regular: "min-h-11 px-5 py-2",
  small: "min-h-9 px-3 py-1 text-base",
};

export interface ButtonLook {
  tone?: keyof typeof TONES;
  size?: keyof typeof SIZES;
}

export function buttonClass({ tone = "leaf", size = "regular" }: ButtonLook): string {
  return `inline-flex items-center justify-center gap-2 rounded-full text-center font-semibold transition duration-150 disabled:cursor-not-allowed disabled:opacity-55 ${TONES[tone]} ${SIZES[size]}`;
}
