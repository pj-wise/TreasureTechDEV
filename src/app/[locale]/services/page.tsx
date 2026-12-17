import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { serviceIds, serviceMeta } from "@/content/services";
import { currentLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/urls";
import { ButtonLink } from "@/components/ui/button";
import { IconTile } from "@/components/ui/service-icon";
import { Reveal } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await currentLocale(), "services");
}

export default async function ServicesPage() {
  const locale = await currentLocale();
  const t = await getTranslations("services");
  const c = await getTranslations("common");
  const nav = await getTranslations("nav");

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: nav("home"), url: absoluteUrl(locale, "/") },
          { name: nav("services"), url: absoluteUrl(locale, "/services") },
        ]}
      />
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} intro={t("hero.intro")} />

      <div className="container-x grid gap-12 pb-24 lg:grid-cols-12">
        <nav aria-label={t("indexLabel")} className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-[calc(var(--header-h)+2.5rem)]">
            <p className="label text-muted">{t("indexLabel")}</p>
            <ol className="mt-6 border-l border-line">
              {serviceIds.map((id, i) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="-ml-px flex min-h-10 items-center gap-3 border-l border-transparent py-1.5 pl-5 text-sm text-fg-2 transition-colors hover:border-brand hover:text-white"
                  >
                    <span aria-hidden className="font-display text-[0.65rem] tracking-[0.2em] text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {t(`items.${id}.title`)}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="lg:col-span-9">
          {serviceIds.map((id, i) => {
            const included = t.raw(`items.${id}.included`) as string[];
            return (
              <section key={id} id={id} aria-labelledby={`${id}-title`} className="group scroll-mt-28 border-t border-line py-16 first:border-t-0 first:pt-0 md:py-20">
                <Reveal className="flex items-center gap-5">
                  <IconTile name={serviceMeta[id].icon} />
                  <span aria-hidden className="font-display text-sm font-semibold tracking-[0.24em] text-brand">
                    {String(i + 1).padStart(2, "0")} / {String(serviceIds.length).padStart(2, "0")}
                  </span>
                </Reveal>
                <Reveal delay={60}>
                  <h2 id={`${id}-title`} className="mt-8 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05]">
                    {t(`items.${id}.title`)}
                  </h2>
                  <p className="mt-5 max-w-2xl text-xl leading-relaxed text-fg-2">{t(`items.${id}.statement`)}</p>
                </Reveal>
                <div className="mt-10 grid gap-8 md:grid-cols-5">
                  <Reveal delay={120} className="panel p-7 md:col-span-3 md:p-8">
                    <h3 className="label text-white">{c("included")}</h3>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {included.map((item) => (
                        <li key={item} className="flex gap-3 text-[0.95rem] text-fg-2">
                          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                  <Reveal delay={180} className="flex flex-col md:col-span-2">
                    <h3 className="label text-white">{c("idealFit")}</h3>
                    <p className="mt-6 flex-1 leading-relaxed text-fg-2">{t(`items.${id}.fit`)}</p>
                    <ButtonLink href={{ pathname: "/contact", query: { type: serviceMeta[id].contactType } }} className="mt-8 self-start" variant="outline">
                      {t(`items.${id}.cta`)}
                    </ButtonLink>
                  </Reveal>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <CtaBand title={t("cta.title")} body={t("cta.body")} secondary={c("viewPricing")} />
    </>
  );
}
