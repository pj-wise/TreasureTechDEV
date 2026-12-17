import { cn } from "@/lib/cn";

/** Spaced uppercase label with an orange tick — "the concept header" pattern. */
export function Eyebrow({ children, className, rule = false }: { children: React.ReactNode; className?: string; rule?: boolean }) {
  return (
    <p className={cn("label flex items-center gap-3", className)}>
      <span aria-hidden className="h-px w-6 bg-brand" />
      <span>{children}</span>
      {rule ? <span aria-hidden className="h-px max-w-56 flex-1 bg-gradient-to-r from-brand/70 to-transparent" /> : null}
    </p>
  );
}

/** Orange-framed tag ("PROPOSED DIGITAL DESIGN CONCEPT" box in the brand concept). */
export function FramedTag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("label inline-flex items-center gap-2 border border-brand/80 px-3 py-1.5 text-[0.68rem] text-fg", className)}>
      {children}
    </span>
  );
}

/** Short orange bar used under headlines. */
export function AccentBar({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block h-[3px] w-16 rounded-full bg-brand", className)} />;
}
