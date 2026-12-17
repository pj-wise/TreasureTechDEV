import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge about the custom design tokens so e.g. `shadow-glow` and `text-fg-2` merge correctly.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      color: ["ink", "surface", "elevated", "fg", "fg-2", "muted", "brand", "brand-bright", "brand-deep", "line", "line-strong"],
      shadow: ["glow", "glow-sm", "panel"],
    },
  },
});

/** Merge class names; later Tailwind utilities override conflicting earlier ones (e.g. `hidden` beats `inline-flex`). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
