import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 text-center font-display font-semibold uppercase leading-tight sm:whitespace-nowrap rounded-[6px] transition-[transform,box-shadow,background-color,border-color,color] duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-offset-4 disabled:opacity-60 disabled:pointer-events-none";
const variants: Record<Variant, string> = {
  // Text is near-black on orange: 6.73:1 (5.5:1 at the darkest gradient stop).
  primary:
    "text-ink bg-[linear-gradient(180deg,#FF7A1F_0%,#FD6219_55%,#E5560F_100%)] shadow-[0_0_0_1px_rgb(253_98_25/0.6),0_12px_40px_-10px_rgb(253_98_25/0.7)] hover:shadow-[0_0_0_1px_rgb(255_122_31/0.9),0_16px_60px_-8px_rgb(253_98_25/0.9)] hover:-translate-y-0.5 active:translate-y-0",
  outline: "text-fg border border-line-strong bg-white/[0.02] hover:border-brand hover:text-white hover:shadow-glow-sm",
  ghost: "text-fg-2 hover:text-white",
};
const sizes: Record<Size, string> = {
  md: "min-h-11 py-2.5 px-5 text-[0.72rem] tracking-[0.2em]",
  lg: "min-h-14 py-3 px-7 text-[0.8rem] tracking-[0.24em]",
};

export function buttonClasses({ variant = "primary", size = "md", className }: { variant?: Variant; size?: Size; className?: string }) {
  return cn(base, variants[variant], sizes[size], className);
}

function Arrow() {
  return <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" strokeWidth={2} />;
}

type LinkProps = ComponentProps<typeof Link> & { variant?: Variant; size?: Size; arrow?: boolean; children: ReactNode };

export function ButtonLink({ variant, size, arrow = true, className, children, ...props }: LinkProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props}>
      <span>{children}</span>
      {arrow ? <Arrow /> : null}
    </Link>
  );
}

export function ButtonAnchor({
  variant,
  size,
  arrow = false,
  className,
  children,
  ...props
}: ComponentProps<"a"> & { variant?: Variant; size?: Size; arrow?: boolean }) {
  return (
    <a className={buttonClasses({ variant, size, className })} {...props}>
      {children}
      {arrow ? <Arrow /> : null}
    </a>
  );
}
