import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { PortfolioProject } from "@/content/portfolio";
import { cn } from "@/lib/cn";
import { Mark } from "@/components/ui/logo";

export interface ProjectCardData extends PortfolioProject {
  category: string;
  summary: string;
}

export interface ProjectCardLabels {
  viewProject: string;
  liveSite: string;
  newTab: string;
}

/**
 * Editorial project card. The project NAME is the link (stretched over the card);
 * the URL is never printed. Thumbnail sits in a minimal browser frame.
 */
export function ProjectCard({
  project,
  labels,
  size = "md",
  priority = false,
  headingLevel = "h3",
}: {
  project: ProjectCardData;
  labels: ProjectCardLabels;
  size?: "lg" | "md";
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  const linked = project.live;
  return (
    <article className="group relative flex h-full flex-col">
      <div
        className={cn(
          "relative overflow-hidden rounded-[10px] border border-line bg-surface transition-[border-color,box-shadow] duration-500",
          linked && "group-hover:border-brand/60 group-hover:shadow-[0_30px_80px_-30px_rgb(253_98_25/0.55)] group-focus-within:border-brand/60",
        )}
      >
        <div aria-hidden className="flex h-8 items-center gap-1.5 border-b border-line bg-elevated px-3">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-brand/70" />
          <span className="ml-3 h-3.5 flex-1 rounded-[3px] bg-white/[0.04]" />
        </div>
        <div className={cn("relative overflow-hidden", size === "lg" ? "aspect-[16/10]" : "aspect-[16/11]")}>
          {project.image ? (
            <Image
              src={`/portfolio/${project.slug}-desktop.webp`}
              alt=""
              fill
              priority={priority}
              sizes={size === "lg" ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"}
              className="object-cover object-top transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_30%_20%,rgb(253_98_25/0.28),transparent_60%),linear-gradient(160deg,#141416,#070708)]">
              <div className="grid-bg absolute inset-0 opacity-70" />
              <div className="relative text-center">
                <Mark className="mx-auto size-14 opacity-90" />
                <p className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.12em] text-white md:text-3xl">{project.name}</p>
              </div>
            </div>
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
          {linked ? (
            <span
              aria-hidden
              className="absolute bottom-4 right-4 grid size-12 translate-y-2 place-items-center rounded-full bg-brand text-ink opacity-0 shadow-glow transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:opacity-100"
            >
              <ArrowUpRight className="size-5" />
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <p className="label text-[0.66rem] text-brand">{project.category}</p>
        <H className={cn("mt-2 font-bold leading-tight", size === "lg" ? "text-3xl md:text-4xl" : "text-2xl")}>
          {linked ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 after:z-10 after:rounded-[10px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-brand-bright"
            >
              {project.name}
              <span className="sr-only"> {labels.newTab}</span>
            </a>
          ) : (
            project.name
          )}
        </H>
        <p className="mt-3 max-w-xl text-fg-2">{project.summary}</p>
        {linked ? (
          <p aria-hidden className="mt-5 inline-flex items-center gap-2 font-display text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-white">
            <span className="relative">
              {labels.viewProject}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
            </span>
            <ArrowUpRight className="size-4 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </p>
        ) : null}
      </div>
    </article>
  );
}
