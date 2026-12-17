import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Check, Minus, Plus } from "lucide-react";
import { customTiers } from "@/content/pricing";
import { currentLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/urls";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconTile } from "@/components/ui/service-icon";
import { Reveal } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/json-ld";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await currentLocale(), "pricing");
}

function List({ items, icon = "check" }: { items: string[]; icon?: "check" | "minus" }) {
  const Icon = icon === "check" ? Check : Minus;
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-[0.95rem] text-fg-2">
          <Icon aria-hidden className={cn("mt-0.5 size-4 shrink-0", icon === "check" ? "text-brand" : "text-muted")} />
          {i}
        </li>
      ))}
    </ul>
  );
}

export default async function PricingPage() {
  const locale = await currentLocale();
  const t = await getTranslations("pricing");
  const c = await getTranslations("common");
  const nav = await getTranslations("nav");
  const faq = t.raw("faq.items") as { q: string; a: string }[];
  const softwareExamples = t.raw("software.examples") as string[];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: nav("home"), url: absoluteUrl(locale, "/") },
          { name: nav("pricing"), url: absoluteUrl(locale, "/pricing") },
        ]}
      />
      <FaqJsonLd items={faq} />
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} intro={t("hero.intro")} />

      {/* Static remake */}
      <section aria-labelledby="remake-title" className="container-x pb-24 md:pb-32">
        <Reveal className="panel panel-edge relative grid overflow-hidden lg:grid-cols-12">
          <div aria-hidden className="absolute -left-20 -top-20 size-80 rounded-full bg-brand/20 blur-[120px]" />
          <div className="relative border-b border-line p-8 md:p-12 lg:col-span-5 lg:border-b-0 lg:border-r">
            <Eyebrow>{t("remake.eyebrow")}</Eyebrow>
            <h2 id="remake-title" className="mt-6 text-4xl font-bold md:text-5xl">
              {t("remake.title")}
            </h2>
            <p className="mt-8 flex items-baseline gap-3">
              <span className="font-display text-7xl font-bold tracking-tight md:text-8xl">{t("remake.price")}</span>
              <span className="text-fg-2">{t("remake.priceNote")}</span>
            </p>
            <p className="mt-2 font-display text-sm font-semibold text-brand">{t("remake.hosting")}</p>
            <p className="mt-8 leading-relaxed text-fg-2">{t("remake.body")}</p>
            <ButtonLink href={{ pathname: "/contact", query: { type: "remake" } }} size="lg" className="mt-10">
              {t("remake.cta")}
            </ButtonLink>
          </div>
          <div className="relative grid gap-10 p-8 sm:grid-cols-2 md:p-12 lg:col-span-7">
            <div>
              <h3 className="label mb-6 text-white">{t("remake.includedTitle")}</h3>
              <List items={t.raw("remake.included") as string[]} />
            </div>
            <div>
              <h3 className="label mb-6 text-muted">{t("remake.excludedTitle")}</h3>
              <List items={t.raw("remake.excluded") as string[]} icon="minus" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Maintenance */}
      <section aria-labelledby="maint-title" className="border-t border-line bg-surface">
        <div className="container-x section-y">
          <SectionHeading id="maint-title" eyebrow={t("maintenance.eyebrow")} title={t("maintenance.title")} intro={t("maintenance.intro")} />
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
            {(["monthly", "hourly"] as const).map((k, i) => (
              <Reveal
                key={k}
                delay={i * 100}
                className={cn("panel relative flex flex-col p-8 md:p-10", k === "monthly" && "panel-edge border-brand/40 shadow-[0_40px_100px_-50px_rgb(253_98_25/0.7)]")}
              >
                {k === "monthly" ? (
                  <span className="label mb-5 self-start bg-brand px-2.5 py-1 text-[0.62rem] text-ink">{t("maintenance.monthly.badge")}</span>
                ) : null}
                <h3 className="text-2xl font-bold">{t(`maintenance.${k}.title`)}</h3>
                <p className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-6xl font-bold tracking-tight">{t(`maintenance.${k}.price`)}</span>
                  <span className="text-fg-2">{t(`maintenance.${k}.unit`)}</span>
                </p>
                <p className="mt-5 text-fg-2">{t(`maintenance.${k}.body`)}</p>
                <div className="mt-8 flex-1 border-t border-line pt-8">
                  <List items={t.raw(`maintenance.${k}.included`) as string[]} />
                </div>
                <ButtonLink
                  href={{ pathname: "/contact", query: { type: "maintenance" } }}
                  variant={k === "monthly" ? "primary" : "outline"}
                  className="mt-10 self-start"
                >
                  {t(`maintenance.${k}.cta`)}
                </ButtonLink>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 flex gap-4 border-l-2 border-brand bg-white/[0.02] p-6">
            <Plus aria-hidden className="mt-1 size-4 shrink-0 text-brand" />
            <p className="max-w-3xl text-fg-2">{t("maintenance.compare")}</p>
          </Reveal>
        </div>
      </section>

      {/* Custom tiers */}
      <section aria-labelledby="custom-title" className="relative overflow-hidden">
        <div className="container-x section-y">
          <SectionHeading id="custom-title" eyebrow={t("custom.eyebrow")} title={t("custom.title")} intro={t("custom.intro")} />
          <div className="mt-16 grid gap-px overflow-hidden rounded-[10px] border border-line bg-line lg:grid-cols-3">
            {customTiers.map((tier, i) => {
              const featured = tier === "business";
              return (
                <Reveal key={tier} delay={i * 100} className={cn("relative flex flex-col bg-ink p-8 md:p-10", featured && "bg-[linear-gradient(180deg,#140b06,#050505_60%)]")}>
                  {featured ? <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent" /> : null}
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold">{t(`custom.tiers.${tier}.title`)}</h3>
                    {featured ? <span className="label shrink-0 border border-brand px-2 py-1 text-[0.6rem] text-brand">{t("custom.tiers.business.badge")}</span> : null}
                  </div>
                  <p className="mt-8 font-display text-4xl font-bold tracking-tight md:text-[2.6rem]">{t(`custom.tiers.${tier}.range`)}</p>
                  <p className="mt-5 text-fg-2">{t(`custom.tiers.${tier}.body`)}</p>
                  <div className="mt-8 flex-1 border-t border-line pt-8">
                    <List items={t.raw(`custom.tiers.${tier}.points`) as string[]} />
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <h3 className="label text-white">{t("custom.includesTitle")}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {(t.raw("custom.includes") as string[]).map((i) => (
                  <li key={i} className="rounded-[4px] border border-line px-3 py-2 text-sm text-fg-2">
                    {i}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">{t("custom.disclaimer")}</p>
            </Reveal>
            <Reveal className="lg:col-span-4 lg:justify-self-end">
              <ButtonLink href={{ pathname: "/contact", query: { type: "custom" } }} size="lg">
                {t("custom.cta")}
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Software */}
      <section aria-labelledby="software-title" className="border-t border-line bg-surface">
        <div className="container-x section-y grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading id="software-title" eyebrow={t("software.eyebrow")} title={t("software.title")} />
            <Reveal>
              <p className="mt-6 font-display text-2xl font-semibold text-brand">{t("software.price")}</p>
              <p className="mt-6 max-w-xl leading-relaxed text-fg-2">{t("software.body")}</p>
              <ButtonLink href={{ pathname: "/contact", query: { type: "software" } }} size="lg" className="mt-10">
                {t("software.cta")}
              </ButtonLink>
            </Reveal>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {softwareExamples.map((ex, i) => (
              <Reveal as="li" key={ex} delay={i * 80} className="panel group flex items-center gap-4 p-6">
                <IconTile size="sm" name={(["layers", "code", "monitor", "phone"] as const)[i % 4]} />
                <span className="font-display font-semibold">{ex}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="container-x section-y">
        <h2 id="faq-title" className="text-[clamp(2rem,4vw,3rem)] font-bold">
          {t("faq.title")}
        </h2>
        <div className="mt-12 border-t border-line">
          {faq.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus aria-hidden className="size-5 shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="max-w-3xl pb-6 leading-relaxed text-fg-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand title={t("hero.title")} body={t("hero.intro")} primary={c("requestQuote")} secondary={c("viewServices")} secondaryHref="/services" />
    </>
  );
}
