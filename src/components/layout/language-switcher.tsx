"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { type Locale, locales } from "@/i18n/routing";
import { cn } from "@/lib/cn";

const short: Record<Locale, string> = { en: "EN", es: "ES", "zh-CN": "中文" };

/** Persist explicitly (the proxy also sets it on navigation) so the choice survives cleared sessions. */
export function persistLocale(locale: Locale) {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`;
  try {
    localStorage.setItem("tt-locale", locale);
  } catch {
    /* storage may be unavailable (private mode) */
  }
}

function useSwitchLocale() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [pending, startTransition] = useTransition();
  const switchTo = (next: Locale) => {
    persistLocale(next);
    startTransition(() => {
      // @ts-expect-error -- params are always valid for the current route
      router.replace({ pathname, params }, { locale: next, scroll: false });
    });
  };
  return { switchTo, pending };
}

/**
 * Disclosure-pattern language menu: a button toggles a list of options.
 * Arrow keys move between options, Escape closes and returns focus, Tab leaves naturally.
 */
export function LanguageSwitcher({ className, align = "right" }: { className?: string; align?: "left" | "right" }) {
  const t = useTranslations("language");
  const current = useLocale() as Locale;
  const { switchTo, pending } = useSwitchLocale();
  const [open, setOpen] = useState(false);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!btn.current?.parentElement?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    list.current?.querySelector<HTMLButtonElement>('[aria-current="true"]')?.focus();
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const items = Array.from(list.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
    const idx = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "Escape") {
      setOpen(false);
      btn.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(idx + 1) % items.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items.at(-1)?.focus();
    }
  };

  return (
    <div className={cn("relative", className)} onKeyDown={onKeyDown}>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex h-11 items-center gap-2 rounded-[6px] border border-line px-3 font-display text-xs font-semibold tracking-[0.14em] text-fg-2 transition-colors hover:border-line-strong hover:text-white aria-expanded:border-brand/70 aria-expanded:text-white"
      >
        <Globe aria-hidden className="size-4 text-brand" strokeWidth={1.75} />
        <span className="sr-only">{t("label")} </span>
        <span>{short[current]}</span>
        <span className="sr-only"> ({t(current)})</span>
        <ChevronDown aria-hidden className={cn("size-3.5 transition-transform", open && "rotate-180")} />
      </button>
      <ul
        id={id}
        ref={list}
        hidden={!open}
        aria-label={t("label")}
        className={cn(
          "panel panel-edge absolute top-[calc(100%+8px)] z-50 min-w-48 overflow-hidden bg-elevated p-1.5",
          align === "right" ? "right-0" : "left-0",
        )}
      >
        {locales.map((l) => (
          <li key={l}>
            <button
              type="button"
              lang={l}
              aria-current={l === current ? "true" : undefined}
              disabled={pending}
              onClick={() => {
                setOpen(false);
                if (l !== current) switchTo(l);
                btn.current?.focus();
              }}
              className="flex min-h-11 w-full items-center justify-between gap-4 rounded-[4px] px-3 text-left text-sm text-fg-2 transition-colors hover:bg-white/5 hover:text-white focus-visible:bg-white/5 aria-[current=true]:text-white"
            >
              <span>{t(l)}</span>
              {l === current ? <Check aria-hidden className="size-4 text-brand" /> : <span aria-hidden className="font-display text-[0.65rem] tracking-[0.18em] text-muted">{short[l]}</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Inline segmented variant for the mobile menu & footer. */
export function LanguageInline({ className }: { className?: string }) {
  const t = useTranslations("language");
  const current = useLocale() as Locale;
  const { switchTo } = useSwitchLocale();
  return (
    <ul aria-label={t("label")} className={cn("flex flex-wrap gap-2", className)}>
      {locales.map((l) => (
        <li key={l}>
          <button
            type="button"
            lang={l}
            aria-current={l === current ? "true" : undefined}
            onClick={() => l !== current && switchTo(l)}
            className="min-h-11 rounded-[6px] border border-line px-4 text-sm text-fg-2 transition-colors hover:border-line-strong hover:text-white aria-[current=true]:border-brand aria-[current=true]:text-white"
          >
            {t(l)}
          </button>
        </li>
      ))}
    </ul>
  );
}
