"use client";

import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { usePathname } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";

/** Sticky bottom CTA on small screens; appears after the hero, hidden on /contact. */
export function MobileCtaBar() {
  const t = useTranslations("common");
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/contact") return null;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition-transform duration-500 ease-[var(--ease-out-expo)] md:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      inert={!visible}
    >
      <div className="flex gap-3">
        <a
          href={`tel:${site.phoneE164}`}
          className="flex h-12 items-center justify-center gap-2 rounded-[6px] border border-line-strong px-4 font-display text-xs font-semibold uppercase tracking-[0.18em] text-white"
        >
          <Phone aria-hidden className="size-4 text-brand" />
          {t("mobileCall")}
        </a>
        <ButtonLink href="/contact" className="h-12 flex-1">
          {t("mobileCta")}
        </ButtonLink>
      </div>
    </div>
  );
}
