import { cn } from "@/lib/cn";

/** Inline TT monogram (vector redraw of the brand mark; source: /public/brand/mark.svg). */
export function Mark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 240 240" fill="none" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path d="M42 60H193L178 85H20Z" fill="#FFFFFF" />
      <path d="M27 95H99V230L72 203V120H47Z" fill="#FFFFFF" />
      <path d="M101 95H161L146 120H128V203L101 230Z" fill="#FD6219" />
      <path d="M38 128C14 160 18 190 62 192C116 195 178 150 203 96C214 72 210 52 192 44C206 54 206 72 194 96C168 146 110 182 66 180C36 179 26 160 38 128Z" fill="#FD6219" />
      <path className="origin-[203px_36px] motion-safe:animate-twinkle" d="M203 14L207.5 32L224 36L207.5 40L203 58L198.5 40L182 36L198.5 32Z" fill="#FD6219" />
      <path d="M116 50C142 40 172 35 202 35L196 41C170 42 146 46 120 54Z" fill="#FD6219" />
    </svg>
  );
}

/**
 * Full lockup: mark | TREASURE TECH / — DESIGN & DEVELOPMENT —
 * The wordmark is live text (Sora) so it stays crisp and is read by assistive tech once.
 */
export function Logo({ className, size = "md", showTagline = true }: { className?: string; size?: "sm" | "md" | "lg"; showTagline?: boolean }) {
  const s = {
    sm: { mark: "size-9", word: "text-[1.05rem]", tag: "text-[0.5rem]", gap: "gap-2.5", bar: "h-8" },
    md: { mark: "size-11", word: "text-[1.25rem]", tag: "text-[0.56rem]", gap: "gap-3", bar: "h-10" },
    lg: { mark: "size-20", word: "text-[2.4rem]", tag: "text-[0.95rem]", gap: "gap-5", bar: "h-20" },
  }[size];
  return (
    <span className={cn("inline-flex items-center", s.gap, className)}>
      <Mark className={cn(s.mark, "shrink-0")} />
      <span aria-hidden className={cn("w-px bg-brand", s.bar)} />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display font-bold uppercase tracking-[-0.01em]", s.word)}>
          Treasure <span className="text-brand">Tech</span>
        </span>
        {showTagline ? (
          <span className={cn("mt-1.5 flex items-center gap-1.5 font-display font-medium uppercase tracking-[0.32em] text-fg-2", s.tag)}>
            <span aria-hidden className="h-px w-3 bg-brand" />
            Design &amp; Development
            <span aria-hidden className="h-px w-3 bg-brand" />
          </span>
        ) : null}
      </span>
    </span>
  );
}
