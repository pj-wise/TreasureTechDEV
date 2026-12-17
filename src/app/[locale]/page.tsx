import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { featuredProjects } from "@/content/portfolio";
import { heroServices, serviceMeta, spotlightServices } from "@/content/services";
import { Link } from "@/i18n/navigation";
import { currentLocale, joinParts } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { localizedProjects, projectLabels } from "@/lib/portfolio-data";
import { ButtonLink } from "@/components/ui/button";
import { DotWave, LaptopGlow, TWatermark } from "@/components/ui/decor";
import { AccentBar, FramedTag } from "@/components/ui/eyebrow";
import { IconTile } from "@/components/ui/service-icon";
import { Reveal } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { ProjectCard } from "@/components/sections/project-card";
import { SectionHeading } from "@/components/sections/section-heading";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await currentLocale(), "home");
}

export default async function HomePage() {
  const locale = await currentLocale();
  const t = await getTranslations("home");
  const c = await getTranslations("common");
  const work = await localizedProjects(featuredProjects);
  const labels = await projectLabels();
  const pillars = t.raw("why.pillars") as { title: string; body: string }[];
  const steps = t.raw("process.steps") as { title: string; body: string }[];
  const topline = t.raw("hero.topline") as string[];

  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section aria-labelledby="hero-title" className="noise relative isolate overflow-hidden pt-[var(--header-h)]">
        <div aria-hidden className="grid-bg absolute inset-0 -z-20 opacity-60" />
        <LaptopGlow className="-right-[30%] -top-24 -z-10 h-[24rem] w-[32rem] opacity-60 sm:-right-[12%] sm:h-[30rem] sm:w-[40rem] lg:-right-28 lg:-top-16 lg:h-[36rem] lg:w-[48rem] lg:opacity-100" />
        <div aria-hidden className="absolute right-[8%] top-[18%] -z-10 size-[26rem] rounded-full bg-brand/20 blur-[150px]" />
        <TWatermark className="-left-6 top-32 -z-10 hidden h-[40rem] lg:block" />
        <DotWave className="-z-10 bottom-0 h-52 opacity-90 md:h-72" />

        <div className="container-x pb-28 pt-10 md:pb-36 md:pt-14">
          <Reveal load variant="fade" className="hidden items-center gap-6 lg:flex">
            <span className="label tracking-[var(--tracking-wide-label)] text-white">Treasure Tech</span>
            <span aria-hidden className="h-px w-40 bg-gradient-to-r from-brand to-brand/0" />
            <span className="label relative z-10 ml-auto mr-[min(22vw,22rem)] flex items-center gap-3 text-[0.68rem] xl:mr-[18rem]">
              {topline.map((item, i) => (
                <span key={item} className="flex items-center gap-3">
                  {i > 0 ? <span aria-hidden className="size-1 rounded-full bg-fg-2" /> : null}
                  {item}
                </span>
              ))}
            </span>
          </Reveal>

          <div className="mt-12 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6 xl:col-span-6">
              <Reveal load>
                <FramedTag>{t("hero.eyebrow")}</FramedTag>
              </Reveal>
              <Reveal load delay={80}>
                <h1 id="hero-title" className="mt-8 text-[clamp(2.6rem,5.4vw,5.6rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
                  {t("hero.titleLead")}
                  {locale === "zh-CN" ? null : " "}
                  <span className="bg-[linear-gradient(180deg,#FF7A1F,#FD6219_60%,#E5560F)] bg-clip-text text-transparent">
                    {joinParts(locale, t("hero.titleAccent"), t("hero.titleTail"))}
                  </span>
                </h1>
              </Reveal>
              <Reveal load delay={160}>
                <AccentBar className="mt-9" />
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-fg-2 md:text-xl">{t("hero.subtitle")}</p>
              </Reveal>
              <Reveal load delay={240} className="mt-10 flex flex-col gap-4 sm:flex-row">
                <ButtonLink href="/contact" size="lg">
                  {c("startProject")}
                </ButtonLink>
                <ButtonLink href="/portfolio" size="lg" variant="outline" arrow={false}>
                  {c("viewWork")}
                </ButtonLink>
              </Reveal>
            </div>

            <div className="relative lg:col-span-6 lg:mt-36 lg:pl-10">
              <span aria-hidden className="absolute bottom-4 left-0 top-4 hidden w-px bg-gradient-to-b from-brand/0 via-brand to-brand/0 lg:block" />
              <h2 className="sr-only">{t("hero.servicesLabel")}</h2>
              <ul className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
                {heroServices.map((id, i) => (
                  <Reveal load as="li" key={id} delay={200 + i * 70} className="group flex gap-4">
                    <IconTile name={serviceMeta[id].icon} />
                    <div>
                      <h3 className="font-display text-[0.95rem] font-bold uppercase leading-snug tracking-[0.02em] text-white">
                        {t(`hero.services.${id}.title`)}
                      </h3>
                      <p className="mt-1.5 text-[0.95rem] leading-snug text-fg-2">{t(`hero.services.${id}.body`)}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── WHY ───────────── */}
      <section aria-labelledby="why-title" className="relative border-t border-line bg-surface">
        <div className="container-x section-y grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
              <SectionHeading id="why-title" eyebrow={t("why.eyebrow")} title={t("why.title")} intro={t("why.intro")} />
            </div>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} className="group relative border-t border-line py-9 first:border-t-0 first:pt-0 lg:first:pt-2">
                <span aria-hidden className="absolute left-0 top-0 h-px w-0 bg-brand transition-[width] duration-700 ease-[var(--ease-out-expo)] group-hover:w-full" />
                <div className="flex gap-6 md:gap-10">
                  <span aria-hidden className="font-display text-sm font-semibold tracking-[0.2em] text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold md:text-[1.7rem]">{p.title}</h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-fg-2">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── SERVICE SPOTLIGHT ───────────── */}
      <section aria-labelledby="spotlight-title" className="relative overflow-hidden">
        <div className="container-x section-y">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading id="spotlight-title" eyebrow={t("spotlight.eyebrow")} title={t("spotlight.title")} />
            <Reveal>
              <ButtonLink href="/services" variant="outline">
                {c("viewServices")}
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-px overflow-hidden rounded-[10px] border border-line bg-line md:grid-cols-2">
            {spotlightServices.map((id, i) => {
              const points = t.raw(`spotlight.items.${id}.points`) as string[];
              return (
                <Reveal key={id} delay={i * 80} className="group relative isolate flex flex-col bg-ink p-8 transition-colors duration-500 hover:bg-[#0d0d0f] md:p-12">
                  <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_0%,rgb(253_98_25/0.16),transparent_55%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  <div className="flex items-start justify-between">
                    <IconTile name={serviceMeta[id].icon} />
                    <span aria-hidden data-n={String(i + 1).padStart(2, "0")} className="font-display text-5xl font-bold text-white/[0.06] before:content-[attr(data-n)] md:text-7xl" />
                  </div>
                  <h3 className="mt-10 text-3xl font-bold">{t(`spotlight.items.${id}.title`)}</h3>
                  <p className="mt-4 max-w-md text-fg-2">{t(`spotlight.items.${id}.body`)}</p>
                  <ul className="mt-8 space-y-3 border-t border-line pt-6">
                    {points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-sm text-fg-2">
                        <Check aria-hidden className="size-4 text-brand" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────── SELECTED WORK ───────────── */}
      <section aria-labelledby="work-title" className="relative border-t border-line bg-surface">
        <div className="container-x section-y">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading id="work-title" eyebrow={t("work.eyebrow")} title={t("work.title")} intro={t("work.intro")} className="lg:col-span-7" />
            <Reveal className="lg:col-span-5 lg:justify-self-end">
              <ButtonLink href="/portfolio" variant="outline">
                {t("work.cta")}
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-x-8 gap-y-16 lg:grid-cols-12">
            {work[0] ? (
              <Reveal className="lg:col-span-7">
                <ProjectCard project={work[0]} labels={labels} size="lg" />
              </Reveal>
            ) : null}
            {work[1] ? (
              <Reveal delay={100} className="lg:col-span-5 lg:mt-24">
                <ProjectCard project={work[1]} labels={labels} />
              </Reveal>
            ) : null}
            {work[2] ? (
              <Reveal className="lg:col-span-5">
                <ProjectCard project={work[2]} labels={labels} />
              </Reveal>
            ) : null}
            {work[3] ? (
              <Reveal delay={100} className="lg:col-span-7">
                <ProjectCard project={work[3]} labels={labels} size="lg" />
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      {/* ───────────── PRICING PREVIEW ───────────── */}
      <section aria-labelledby="pricing-title" className="relative overflow-hidden">
        <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[160px]" />
        <div className="container-x section-y">
          <SectionHeading id="pricing-title" eyebrow={t("pricing.eyebrow")} title={t("pricing.title")} intro={t("pricing.intro")} />
          <Reveal className="panel panel-edge mt-16 grid overflow-hidden md:grid-cols-3">
            {(["remake", "maintenance", "custom"] as const).map((k, i) => (
              <div key={k} className={`relative flex flex-col p-8 md:p-10 ${i > 0 ? "border-t border-line md:border-l md:border-t-0" : ""}`}>
                <h3 className="label text-white">{t(`pricing.${k}.label`)}</h3>
                <p className="mt-8 font-display text-6xl font-bold tracking-tight text-white">{t(`pricing.${k}.price`)}</p>
                <p className="mt-2 text-sm text-brand">{t(`pricing.${k}.note`)}</p>
                <p className="mt-6 flex-1 text-fg-2">{t(`pricing.${k}.body`)}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/pricing">{t("pricing.cta")}</ButtonLink>
            <ButtonLink href="/contact" variant="outline" arrow={false}>
              {c("requestQuote")}
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* ───────────── PROCESS ───────────── */}
      <section aria-labelledby="process-title" className="relative border-t border-line bg-surface">
        <div className="container-x section-y">
          <SectionHeading id="process-title" eyebrow={t("process.eyebrow")} title={t("process.title")} intro={t("process.intro")} />
          <ol className="relative mt-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <Reveal as="li" variant="line" aria-hidden className="pointer-events-none absolute left-0 right-0 top-[1.4rem] hidden h-px bg-gradient-to-r from-brand via-brand/60 to-brand/0 lg:block" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 120} className="relative">
                <div className="flex items-center gap-4">
                  <span className="relative grid size-11 place-items-center rounded-full border border-brand bg-ink font-display text-sm font-bold text-brand shadow-glow-sm">
                    {i + 1}
                  </span>
                  <span aria-hidden className="h-px flex-1 bg-line lg:hidden" />
                </div>
                <h3 className="mt-8 text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-fg-2">{s.body}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-16">
            <Link href="/contact" className="link-underline font-display text-sm font-semibold uppercase tracking-[0.2em] text-brand">
              {c("bookCall")} →
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow={t("finalCta.eyebrow")}
        title={t("finalCta.title")}
        body={t("finalCta.body")}
        primary={t("finalCta.primary")}
        secondary={t("finalCta.secondary")}
      />
    </>
  );
}
