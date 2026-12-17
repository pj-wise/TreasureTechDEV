import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { portfolioFilters, projects } from "@/content/portfolio";
import { currentLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { localizedProjects, projectLabels } from "@/lib/portfolio-data";
import { absoluteUrl } from "@/lib/urls";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await currentLocale(), "portfolio");
}

export default async function PortfolioPage() {
  const locale = await currentLocale();
  const t = await getTranslations("portfolio");
  const nav = await getTranslations("nav");
  const c = await getTranslations("common");
  const items = await localizedProjects();
  const labels = await projectLabels();
  const filterLabels = Object.fromEntries(portfolioFilters.map((f) => [f, t(`filters.${f}`)])) as Record<(typeof portfolioFilters)[number], string>;
  const countLabels = Object.fromEntries(Array.from({ length: projects.length + 1 }, (_, n) => [n, t("count", { count: n })]));

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: nav("home"), url: absoluteUrl(locale, "/") },
          { name: nav("portfolio"), url: absoluteUrl(locale, "/portfolio") },
        ]}
      />
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} intro={t("hero.intro")} />
      <section aria-label={t("hero.eyebrow")} className="container-x pb-28 md:pb-36">
        <PortfolioGrid projects={items} labels={labels} filterLabels={filterLabels} groupLabel={t("filterLabel")} countLabels={countLabels} />
      </section>
      <CtaBand title={t("cta.title")} body={t("cta.body")} secondary={c("viewPricing")} />
    </>
  );
}
