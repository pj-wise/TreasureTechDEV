// Captures desktop + mobile thumbnails of each portfolio site into public/portfolio/.
// Run: node scripts/capture-portfolio.mjs   (re-run any time a client site changes)
import { chromium } from "@playwright/test";
import fs from "node:fs";
import sharp from "sharp";

const sites = {
  "concours-garage": "https://concoursgarage.vercel.app/",
  "equinox-tinting": "https://www.equinoxtinting.com/",
  "indvl-auto": "https://indvlauto.vercel.app/",
  "pj-wise": "https://pjwise.dev/",
  "ntense-car-wraps": "https://www.ntensecarwraps.com/",
  allcar: "https://allcar-eight.vercel.app/",
  "hyatt-services": "https://hyattservices.vercel.app/",
  "debbie-motors": "https://debbiesmotors.vercel.app/",
};
const only = process.argv[2];
fs.mkdirSync("public/portfolio", { recursive: true });
const browser = await chromium.launch();
for (const [slug, url] of Object.entries(sites)) {
  if (only && slug !== only) continue;
  for (const [variant, viewport] of [["desktop", { width: 1600, height: 1000 }], ["mobile", { width: 430, height: 900 }]]) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: variant === "mobile" ? 2 : 1, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    } catch {
      /* networkidle can time out on sites with long-polling; continue with what loaded */
    }
    await page.waitForTimeout(3500);
    const buf = await page.screenshot({ type: "png" });
    const width = variant === "desktop" ? 1600 : 640;
    await sharp(buf).resize(width).webp({ quality: 78 }).toFile(`public/portfolio/${slug}-${variant}.webp`);
    console.log("captured", slug, variant);
    await ctx.close();
  }
}
await browser.close();
