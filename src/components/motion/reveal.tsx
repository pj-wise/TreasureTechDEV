import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Server-only reveal wrapper — animation is pure CSS (see globals.css). `load` = animate on page load (above the fold). */
export function Reveal({
  as: Tag = "div",
  delay = 0,
  variant = "up",
  load = false,
  className,
  children,
  ...rest
}: {
  as?: ElementType;
  delay?: number;
  variant?: "up" | "fade" | "line";
  load?: boolean;
  className?: string;
  children?: ReactNode;
} & Record<string, unknown>) {
  return (
    <Tag
      {...(load ? { "data-reveal-load": variant } : { "data-reveal": variant })}
      style={{ "--reveal-delay": `${delay}ms`, "--reveal-stagger": Math.round(delay / 25) } as CSSProperties} className={cn(className)} {...rest}>
      {children}
    </Tag>
  );
}
