# Treasure Tech — Design & Development

The marketing site for Treasure Tech: websites, custom software, mobile apps, business automation, SEO and multilingual experiences. It's available in English, Spanish and Simplified Chinese, is installable as a PWA, and is SEO-ready.

```bash
npm install
npm run dev            # http://localhost:3000 → redirects to /en (or the visitor's language)
npm run build && npm start
```

Architecture and coding conventions are in [`CLAUDE.md`](./CLAUDE.md). Visual tokens are in [`design-tokens.json`](./design-tokens.json).

---

## Editing content

All visible text lives in **`src/messages/en.json`, `es.json` and `zh-CN.json`**. Every key must exist in all three files, and `npm test` fails if one is missing.

### Portfolio projects

1. Open **`src/content/portfolio.ts`**. Each entry has:
   - `slug`: a unique id, also used for the image filenames.
   - `name`: the visible project name. It is also the link text, so raw URLs are never shown.
   - `url`: the live site. It is used only as the link target.
   - `filter`: one of `automotive`, `services` or `personal`. This drives the category chips.
   - `featured: true`: shows the project on the home page. Keep this to at most 4 projects.
   - `live: false`: hides the outbound link, for example while a site is down.
   - `image: false`: shows a branded cover instead of a screenshot.
2. Add the category label and summary under `portfolio.projects.<slug>` in all three message files.
3. Capture thumbnails from the live site:
   ```bash
   npm run assets:portfolio              # all projects
   node scripts/capture-portfolio.mjs indvl-auto   # just one
   ```
   This writes `public/portfolio/<slug>-desktop.webp` and `<slug>-mobile.webp`. If you add a new slug, also add it to the `sites` map in `scripts/capture-portfolio.mjs`.

**Current notes:**
- **Ntense Car Wraps:** ntensecarwraps.com currently serves an expired-domain parking page, so it is set to `live: false, image: false`. Once the domain is renewed, set both back to `true` and recapture.
- **AllCar and Hyatt Services:** these names are placeholders and may be revised. Edit `name` in `portfolio.ts`.

### Pricing

- Display copy and formatted prices are under `pricing.*` and `home.pricing.*` in the message files.
- The numeric values are in **`src/content/pricing.ts`**. They feed the JSON-LD offers.
- When you change a price, update both places. `npm test` checks that they match in every language.

### Business details

Phone, email, site URL and the areas served for local SEO are in **`src/config/site.ts`**. If you publish a street address or social profiles, add them there too. They flow into the structured data automatically.

---

## Contact form delivery

Copy `.env.example` to `.env.local` and configure at least one delivery channel:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` | Emails each inquiry through [Resend](https://resend.com). The from-address must be on a verified domain. |
| `CONTACT_TO_EMAIL` | Recipient address. Defaults to `info@treasuretech.dev`. |
| `CONTACT_WEBHOOK_URL` | Also POSTs each inquiry as JSON, for Zapier, Make, Slack or a CRM. |
| `NEXT_PUBLIC_SITE_URL` | The canonical origin. Defaults to `https://treasuretech.dev`. |

What happens if nothing is configured:
- **Development:** submissions are logged to the console.
- **Production:** the API returns 503, and the form shows an error with the direct email and phone.

Built-in protections:
- **Honeypot:** a hidden field silently drops bot submissions.
- **Rate limit:** each IP gets 5 submissions per 10 minutes. The limit is in-memory, so it is per server instance.

---

## Quality checks

```bash
npm run typecheck
npm run lint
npm test               # Vitest: translations parity, pricing sync, portfolio data, schema, API route, form
npm run build && npm run test:e2e   # Playwright: routing/SEO, i18n, portfolio, contact, axe a11y, mobile nav, PWA
```

## PWA

- `src/app/manifest.ts` provides the manifest, including maskable icons and shortcuts.
- `src/sw/sw.ts` is the service worker. `npm run build` bundles it into `public/sw.js` via the `prebuild` step, using Serwist's CLI. Pages are network-first, and `/offline.html` is the fallback.
- The service worker registers in production only.
