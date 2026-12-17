"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Mail, Menu, Phone, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { LanguageInline, LanguageSwitcher } from "./language-switcher";
import { navItems } from "./nav-items";

export function Header() {
  const t = useTranslations("nav");
  const a = useTranslations("a11y");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on route change (state adjusted during render — no effect needed).
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
  }

  // Scroll lock + focus management + Escape + focus trap.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    // Everything behind the menu is removed from the tab order and accessibility tree.
    const behind = [document.getElementById("main"), document.querySelector("body > footer, main + footer")].filter(Boolean) as HTMLElement[];
    behind.forEach((el) => (el.inert = true));
    const first = panel.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
      if (e.key === "Tab" && panel.current) {
        const f = [menuBtn.current, ...Array.from(panel.current.querySelectorAll<HTMLElement>("a,button:not([disabled])"))].filter((x): x is HTMLElement => !!x);
        if (!f.length) return;
        const firstEl = f[0];
        const lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        open ? "border-b border-line bg-ink" : scrolled ? "border-b border-line bg-ink/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" className="relative z-[60] shrink-0 rounded-sm">
          <span className="block lg:hidden">
            <Logo size="sm" />
          </span>
          <span className="hidden lg:block">
            <Logo size="md" />
          </span>
        </Link>

        <nav aria-label={a("primaryNav")} className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {navItems.slice(1).map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="group relative flex h-11 items-center px-3 font-display text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-fg-2 transition-colors hover:text-white aria-[current=page]:text-white"
                >
                  {t(item.key)}
                  <span
                    aria-hidden
                    className="absolute inset-x-3 bottom-1.5 h-px origin-left scale-x-0 bg-brand transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100 group-aria-[current=page]:scale-x-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher className="hidden sm:block" />
          <ButtonLink href="/contact" size="md" className="hidden md:inline-flex">
            {t("cta")}
          </ButtonLink>
          <button
            ref={menuBtn}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? a("closeMenu") : a("openMenu")}
            onClick={() => setOpen((o) => !o)}
            className="relative z-[60] grid size-11 place-items-center rounded-[6px] border border-line text-white transition-colors hover:border-brand lg:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>
    </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={panel}
            aria-label={t("menuLabel")}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0.15 : 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-ink pt-[var(--header-h)] lg:hidden"
          >
            <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
            <div aria-hidden className="pointer-events-none absolute -right-24 top-1/3 size-80 rounded-full bg-brand/20 blur-[100px]" />
            <nav aria-label={a("primaryNav")} className="container-x relative flex-1 py-8">
              <ul className="border-t border-line">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.key}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.25 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-line"
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="group flex min-h-16 items-center justify-between py-3 font-display text-[clamp(1.75rem,8vw,2.75rem)] font-bold tracking-tight text-white aria-[current=page]:text-brand"
                    >
                      <span>{t(item.key)}</span>
                      <span aria-hidden className="font-display text-xs font-semibold tracking-[0.2em] text-muted group-hover:text-brand">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-8 max-w-sm text-fg-2">{t("menuTagline")}</p>
              <LanguageInline className="mt-6" />
              <div className="mt-8 flex flex-col gap-3 text-fg-2">
                <a href={`tel:${site.phoneE164}`} className="flex min-h-11 items-center gap-3 hover:text-white">
                  <Phone aria-hidden className="size-4 text-brand" /> {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 hover:text-white">
                  <Mail aria-hidden className="size-4 text-brand" /> {site.email}
                </a>
              </div>
              <ButtonLink href="/contact" size="lg" className="mt-8 w-full" onClick={() => setOpen(false)}>
                {t("cta")}
              </ButtonLink>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
