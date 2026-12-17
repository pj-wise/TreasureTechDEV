@AGENTS.md

# Treasure Tech — implementation notes

Marketing site for Treasure Tech Design & Development. Next.js 16 (App Router, **Cache Components on**), React 19, strict TypeScript, Tailwind CSS v4, next-intl 4, Serwist PWA, Vitest + Playwright.

## Commands

| Task | Command |
| --- | --- |
| Dev server | `npm run dev` |
| Production build (also builds `public/sw.js`) | `npm run build` → `npm start` |
| Typecheck | `npm run typecheck` |
| Lint | `npm run lint` |
| Unit + component tests | `npm test` |
| E2E (run `npm run build` first) | `npm run test:e2e` |
| Regenerate icons / OG image / portfolio thumbnails | `npm run assets:icons` · `npm run assets:og` · `npm run assets:portfolio` |

## Architecture

```
src/
  app/[locale]/           Root layout (html lang) + all pages. `locale` is a root param.
    layout.tsx            Fonts, header/footer, client i18n provider (subset of namespaces), JSON-LD
    page.tsx              Home
    services|portfolio|pricing|about|contact/page.tsx
    [...rest]/page.tsx    → localized 404 (not-found.tsx)
  app/api/contact/        Lead intake (Zod-validated, Resend and/or webhook)
  app/sitemap.ts robots.ts manifest.ts apple-icon.png icon.png
  i18n/                   routing.ts (locales + localized pathnames), navigation.ts, request.ts
  proxy.ts                next-intl locale negotiation/redirects (Next 16 "proxy" = old middleware)
  messages/{en,es,zh-CN}.json   ALL user-facing copy
  content/                Structured data: portfolio.ts, services.ts, pricing.ts
  config/site.ts          Business facts (phone, email, URL, area served)
  components/
    layout/               header (+ mobile menu), footer, language-switcher, mobile-cta-bar
    sections/             page-hero, section-heading, cta-band, project-card, portfolio-grid
    ui/                   logo (vector TT mark + live-text wordmark), button, eyebrow, service-icon, decor
    motion/               reveal (CSS-only), smooth-scroll (Lenis)
    forms/contact-form    React Hook Form + Zod (schema in lib/contact-schema.ts, shared with API)
    seo/json-ld           ProfessionalService, WebSite, BreadcrumbList, FAQPage
    pwa/sw-registration   registers /sw.js in production
  sw/sw.ts                Service worker source → bundled by `serwist build` (serwist.config.mjs)
public/offline.html       Offline fallback (trilingual, self-contained)
```

## Conventions

- **Server Components by default.** Client components only for interactivity: header/menu, language switcher, portfolio filter, contact form, Lenis, SW registration.
- **Locale access:** pages call `currentLocale()` (`lib/locale.ts`, wraps `next/root-params`). Do not read `params` for the locale.
- **Copy never lives in components.** Add a key to all three message files; `npm test` enforces identical keys and ICU placeholders across locales.
- **Links:** use `Link` from `@/i18n/navigation` with internal pathnames (`"/pricing"`), never hard-coded `/es/precios`. URLs for metadata come from `lib/urls.ts`.
- **Class names:** always compose with `cn()` (clsx + tailwind-merge) so overrides like `hidden md:inline-flex` win over base classes.
- **Grids:** `.grid` defaults to `minmax(0,1fr)` columns (base layer) so long words/no-wrap labels cannot overflow on mobile.
- **Motion:** `<Reveal>` is CSS-only. Default = scroll-driven (`animation-timeline: view()`); `load` = entrance on page load for above-the-fold content. Never toggle classes/attributes on server-rendered elements from JS (causes hydration mismatches with streamed boundaries). Everything is disabled under `prefers-reduced-motion` and for print.
- **Accessibility:** WCAG 2.2 AA. Visible label text must be contained in the accessible name (no `aria-label` that drops visible text). Decorative text (big numerals) uses CSS `content`, not text nodes. Axe runs in e2e for every page.
- **Brand color:** `#FD6219` is AA for text on all dark surfaces; on orange fills use `text-ink`.
- **Cache Components note:** `new Date()` must live inside a `"use cache"` function (see footer `currentYear`). Previous routes stay mounted (hidden) via `<Activity>` after client navigation — in tests target `:visible` elements.
- **Honesty rule:** no testimonials, metrics, client logos or badges that imply data we don't have.

## Brand assets

- `public/brand/mark.svg` — vector redraw of the TT monogram from `design-reference/concept.png`. Replace with the official vector when available, then run `npm run assets:icons && npm run assets:og`. `components/ui/logo.tsx` inlines the same paths — update both.
- Wordmark is live text (Sora 700, "TECH" in orange) for crispness and accessibility.
