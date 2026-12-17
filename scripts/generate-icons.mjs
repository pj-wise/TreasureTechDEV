// Generates the PWA / favicon icon set from public/brand/mark.svg.
// Run: node scripts/generate-icons.mjs  (re-run after replacing mark.svg with an official vector)
import fs from "node:fs";
import sharp from "sharp";

const BG = "#050505";
const markBuf = fs.readFileSync("public/brand/mark.svg");
fs.mkdirSync("public/icons", { recursive: true });

async function icon(size, padRatio, out, bg = BG) {
  const inner = Math.round(size * (1 - padRatio * 2));
  const m = await sharp(markBuf, { density: 600 })
    .resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: m, gravity: "center" }])
    .png()
    .toFile(out);
}

await icon(192, 0.1, "public/icons/icon-192.png");
await icon(512, 0.1, "public/icons/icon-512.png");
await icon(512, 0.2, "public/icons/icon-maskable-512.png");
await icon(180, 0.1, "src/app/apple-icon.png");
await icon(64, 0.04, "src/app/icon.png");
await icon(48, 0.04, "public/icons/favicon-48.png");
console.log("icons generated");
