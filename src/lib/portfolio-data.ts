import { getTranslations } from "next-intl/server";
import { type PortfolioProject, projects } from "@/content/portfolio";
import type { ProjectCardData, ProjectCardLabels } from "@/components/sections/project-card";

export async function localizedProjects(list: PortfolioProject[] = projects): Promise<ProjectCardData[]> {
  const t = await getTranslations("portfolio.projects");
  return list.map((p) => ({ ...p, category: t(`${p.slug}.category`), summary: t(`${p.slug}.summary`) }));
}

export async function projectLabels(): Promise<ProjectCardLabels> {
  const t = await getTranslations("portfolio");
  const a = await getTranslations("a11y");
  return { viewProject: t("viewProject"), liveSite: t("liveSite"), newTab: a("opensNewTab") };
}
