import { ArrowUp, Mail, Phone } from "lucide-react";
import { cacheLife } from "next/cache";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/ui/logo";
import { DotWave } from "@/components/ui/decor";
import { LanguageInline } from "./language-switcher";
import { navItems } from "./nav-items";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const a = await getTranslations("a11y");
  const home = await getTranslations("home");
  const year = await currentYear();
  const services = t.raw("serviceLinks") as string[];
  // Order matches footer.serviceLinks in the message files.
  const serviceAnchors = ["web", "software", "mobile", "automation", "seo", "multilingual"] as const;
  const pillars = home.raw("pillars") as string[];

  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-ink pb-28 pt-20 lg:pb-12">
      <DotWave className="-z-10 bottom-0 h-56 opacity-50" />
      <div className="container-x">
        <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo size="md" />
            <p className="mt-6 max-w-md text-fg-2">{t("statement")}</p>
            <p aria-hidden className="label mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.68rem]">
              {pillars.map((p, i) => (
                <span key={p} className="flex items-center gap-3">
                  {i > 0 ? <span className="size-1 rounded-full bg-brand" /> : null}
                  {p}
                </span>
              ))}
            </p>
          </div>

          <nav aria-label={a("footerNav")} className="lg:col-span-2">
            <h2 className="label text-muted">{t("navTitle")}</h2>
            <ul className="mt-5 space-y-1">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className="link-underline inline-flex min-h-10 items-center text-fg-2 hover:text-white">
                    {nav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sm:col-span-1 lg:col-span-3">
            <h2 className="label text-muted">{t("servicesTitle")}</h2>
            <ul className="mt-5 space-y-1">
              {services.map((s, i) => (
                <li key={s}>
                  <Link href={{ pathname: "/services", hash: serviceAnchors[i] }} className="link-underline inline-flex min-h-10 items-center text-fg-2 hover:text-white">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="label text-muted">{t("contactTitle")}</h2>
            <ul className="mt-5 space-y-1">
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center gap-2.5 text-fg-2 hover:text-white">
                  <Mail aria-hidden className="size-4 shrink-0 text-brand" />
                  <span className="whitespace-nowrap">{site.email}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${site.phoneE164}`} className="inline-flex min-h-10 items-center gap-2.5 text-fg-2 hover:text-white">
                  <Phone aria-hidden className="size-4 shrink-0 text-brand" />
                  {site.phone}
                </a>
              </li>
            </ul>
            <h2 className="label mt-8 text-muted">{t("languageTitle")}</h2>
            <LanguageInline className="mt-4" />
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t("rights", { year })}</p>
          <a href="#main" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
            {t("backToTop")} <ArrowUp aria-hidden className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
