/**
 * Service catalogue. Copy is in src/messages/*.json → `services.items.<id>`.
 * `icon` maps to a Lucide icon in src/components/ui/service-icon.tsx.
 * `contactType` pre-selects the project type when the CTA opens the contact form.
 */
export const serviceIds = [
  "web",
  "remake",
  "custom",
  "software",
  "mobile",
  "automation",
  "seo",
  "multilingual",
  "maintenance",
] as const;
export type ServiceId = (typeof serviceIds)[number];

export type ProjectType = "remake" | "custom" | "software" | "mobile" | "automation" | "seo" | "maintenance" | "other";

export const serviceMeta: Record<ServiceId, { icon: IconName; contactType: ProjectType }> = {
  web: { icon: "monitor", contactType: "custom" },
  remake: { icon: "refresh", contactType: "remake" },
  custom: { icon: "pen", contactType: "custom" },
  software: { icon: "code", contactType: "software" },
  mobile: { icon: "phone", contactType: "mobile" },
  automation: { icon: "layers", contactType: "automation" },
  seo: { icon: "search", contactType: "seo" },
  multilingual: { icon: "globe", contactType: "other" },
  maintenance: { icon: "wrench", contactType: "maintenance" },
};

/** The six hero tiles (mirrors the brand concept). */
export const heroServices = ["web", "software", "mobile", "automation", "seo", "multilingual"] as const;
export const spotlightServices = ["web", "software", "automation", "seo"] as const;

export type IconName = "monitor" | "refresh" | "pen" | "code" | "phone" | "layers" | "search" | "globe" | "wrench";
