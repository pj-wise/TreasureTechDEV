/**
 * Portfolio projects — the single source of truth for /portfolio and the home preview.
 *
 * HOW TO EDIT
 * - Add/remove/reorder entries in `projects`. Order here = order on the site.
 * - Localized text (category label + summary) lives in src/messages/{en,es,zh-CN}.json
 *   under `portfolio.projects.<slug>`. Add the same slug to all three files.
 * - Thumbnails live in /public/portfolio/<slug>-desktop.webp and <slug>-mobile.webp.
 *   Regenerate from the live sites with: node scripts/capture-portfolio.mjs <slug>
 *   Set `image: false` to show a branded typographic cover instead.
 * - `live: false` hides the outbound link (use when a client site is down or unpublished).
 * - Raw URLs are NEVER rendered in the UI — only used as link targets.
 */
export type PortfolioFilter = "automotive" | "services" | "personal";

export interface PortfolioProject {
  slug: string;
  /** Display name — this is the visible link text. */
  name: string;
  url: string;
  filter: PortfolioFilter;
  image: boolean;
  live: boolean;
  featured: boolean;
  /** Accent used for the typographic cover / hover glow. */
  tone: "orange" | "steel" | "gold";
}

export const projects: PortfolioProject[] = [
  { slug: "concours-garage", name: "The Concours Garage", url: "https://concoursgarage.vercel.app/", filter: "automotive", image: true, live: true, featured: true, tone: "gold" },
  { slug: "equinox-tinting", name: "Equinox Tinting", url: "https://www.equinoxtinting.com/", filter: "automotive", image: true, live: true, featured: true, tone: "steel" },
  { slug: "debbie-motors", name: "Debbie Motors", url: "https://debbiesmotors.vercel.app/", filter: "automotive", image: true, live: true, featured: true, tone: "gold" },
  { slug: "indvl-auto", name: "INDVL Auto", url: "https://indvlauto.vercel.app/", filter: "automotive", image: true, live: true, featured: true, tone: "steel" },
  { slug: "pj-wise", name: "PJ Wise", url: "https://pjwise.dev/", filter: "personal", image: true, live: true, featured: false, tone: "orange" },
  // NOTE: As of Dec 2026 ntensecarwraps.com resolves to an expired-domain parking page.
  // Flip `live` + `image` back to true (and re-run the capture script) once the domain is renewed.
  { slug: "ntense-car-wraps", name: "Ntense Car Wraps", url: "https://www.ntensecarwraps.com/", filter: "automotive", image: false, live: false, featured: false, tone: "orange" },
  // NOTE: "AllCar" is a working name and may be revised if preferred.
  { slug: "allcar", name: "AllCar", url: "https://allcar-eight.vercel.app/", filter: "automotive", image: true, live: true, featured: false, tone: "steel" },
  // NOTE: "Hyatt Services" is a working name and may be revised if preferred.
  { slug: "hyatt-services", name: "Hyatt Services", url: "https://hyattservices.vercel.app/", filter: "services", image: true, live: true, featured: false, tone: "steel" },
];

export const portfolioFilters = ["all", "automotive", "services", "personal"] as const;
export type PortfolioFilterOption = (typeof portfolioFilters)[number];

export const featuredProjects = projects.filter((p) => p.featured);
