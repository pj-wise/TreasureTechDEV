import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { currentLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/urls";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Mark } from "@/components/ui/logo";
import { Reveal } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await currentLocale(), "about");
}

export default async function AboutPage() {
  const locale = await currentLocale();
  const t = await getTranslations("about");
  const nav = await getTranslations("nav");
  const home = await getTranslations("home");
  const principles = t.raw("principles.items") as { title: string; body: string }[];
  const pillars = home.raw("pillars") as string[];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: nav("home"), url: absoluteUrl(locale, "/") },
          { name: nav("about"), url: absoluteUrl(locale, "/about") },
        ]}
      />
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} intro={t("hero.intro")} />

      {/* Philosophy — oversized statement */}
      <section aria-labelledby="philosophy-title" className="relative overflow-hidden border-t border-line bg-surface">
        <Mark className="pointer-events-none absolute -left-32 top-1/2 size-[34rem] -translate-y-1/2 opacity-[0.04]" />
        <div className="container-x section-y grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>{t("philosophy.eyebrow")}</Eyebrow>
            <h2 id="philosophy-title" className="mt-6 text-4xl font-bold md:text-5xl">
              {t("philosophy.title")}
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7 lg:col-start-6">
            <p className="font-display text-[clamp(1.5rem,2.8vw,2.35rem)] font-semibold leading-[1.3] text-white">{t("philosophy.body")}</p>
          </Reveal>
        </div>
      </section>

      {/* Pillars marquee line */}
      <div aria-hidden className="overflow-hidden border-y border-line py-8">
        <div className="wave-drift flex w-max gap-16 font-display text-[clamp(2.5rem,7vw,6rem)] font-extrabold uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.22)] motion-reduce:animate-none">
          {[...pillars, ...pillars, ...pillars, ...pillars].map((p, i) => (
            <span key={i} className="flex items-center gap-16">
              {p}
              <span className="size-3 rounded-full bg-brand" />
            </span>
          ))}
        </div>
      </div>

      {/* Principles */}
      <section aria-labelledby="principles-title" className="container-x section-y">
        <Reveal>
          <Eyebrow>{t("principles.eyebrow")}</Eyebrow>
        </Reveal>
        <h2 id="principles-title" className="sr-only">
          {t("principles.eyebrow")}
        </h2>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[10px] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 90} className="group relative bg-ink p-8 transition-colors duration-500 hover:bg-[#0c0c0e] md:p-10">
              <span aria-hidden className="absolute left-0 top-0 h-px w-0 bg-brand transition-[width] duration-700 ease-[var(--ease-out-expo)] group-hover:w-full" />
              <span aria-hidden className="font-display text-sm font-semibold tracking-[0.2em] text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 text-2xl font-bold">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-fg-2">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section aria-labelledby="approach-title" className="border-t border-line bg-surface">
        <div className="container-x section-y grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <Eyebrow>{t("approach.eyebrow")}</Eyebrow>
            <h2 id="approach-title" className="mt-6 text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.04]">
              {t("approach.title")}
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5 lg:col-start-8">
            <p className="text-lg leading-relaxed text-fg-2">{t("approach.body")}</p>
          </Reveal>
        </div>
      </section>

      <CtaBand title={t("cta.title")} body={t("cta.body")} />
    </>
  );
}
