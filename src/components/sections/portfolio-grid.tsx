"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { type PortfolioFilterOption, portfolioFilters } from "@/content/portfolio";
import { cn } from "@/lib/cn";
import { ProjectCard, type ProjectCardData, type ProjectCardLabels } from "./project-card";

/** Editorial rhythm: large / small alternating spans on a 12-col grid. */
const spans = ["lg:col-span-7", "lg:col-span-5 lg:mt-24", "lg:col-span-5", "lg:col-span-7"];

export function PortfolioGrid({
  projects,
  labels,
  filterLabels,
  groupLabel,
  countLabels,
}: {
  projects: ProjectCardData[];
  labels: ProjectCardLabels;
  filterLabels: Record<PortfolioFilterOption, string>;
  groupLabel: string;
  /** Pre-formatted "N projects" strings keyed by count. */
  countLabels: Record<number, string>;
}) {
  const [filter, setFilter] = useState<PortfolioFilterOption>("all");
  const reduce = useReducedMotion();
  const available = portfolioFilters.filter((f) => f === "all" || projects.some((p) => p.filter === f));
  const visible = filter === "all" ? projects : projects.filter((p) => p.filter === filter);

  return (
    <>
      <div className="flex flex-col gap-6 border-y border-line py-6 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label={groupLabel} className="flex flex-wrap gap-2">
          {available.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "min-h-11 rounded-full border px-5 font-display text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-[background-color,border-color,color,box-shadow] duration-300",
                filter === f ? "border-brand bg-brand text-ink shadow-glow-sm" : "border-line-strong text-fg-2 hover:border-brand/60 hover:text-white",
              )}
            >
              {filterLabels[f]}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="label text-muted">
          {countLabels[visible.length]}
        </p>
      </div>

      <LayoutGroup>
        <motion.ul layout={!reduce} className="mt-16 grid gap-x-8 gap-y-20 md:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={cn(spans[i % spans.length], "md:mt-0")}
              >
                <ProjectCard project={p} labels={labels} size={i % 4 === 0 || i % 4 === 3 ? "lg" : "md"} priority={i < 2} headingLevel="h2" />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
    </>
  );
}
