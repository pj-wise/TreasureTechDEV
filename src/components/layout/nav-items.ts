import type { AppPathname } from "@/i18n/routing";

export const navItems: { href: AppPathname; key: "home" | "services" | "portfolio" | "pricing" | "about" | "contact" }[] = [
  { href: "/", key: "home" },
  { href: "/services", key: "services" },
  { href: "/portfolio", key: "portfolio" },
  { href: "/pricing", key: "pricing" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
];
