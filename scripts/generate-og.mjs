// Renders public/og.png (1200×630) — the default social share image.
// Run: node scripts/generate-og.mjs
import fs from "node:fs";
import sharp from "sharp";

const mark = fs.readFileSync("public/brand/mark.svg", "utf8").replace(/<svg[^>]*>/, "").replace("</svg>", "").replace(/<!--.*?-->/gs, "");
let dots = "";
for (let r = 0; r < 18; r++) {
  for (let c = 0; c <= 90; c++) {
    const x = (c / 90) * 1200;
    const t = (c / 90) * Math.PI * 2;
    const y = 470 + Math.sin(t + r * 0.18) * 50 + r * 8;
    const op = (0.15 + (1 - Math.abs(Math.sin(t + r * 0.2))) * 0.6).toFixed(2);
    dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.8 + r * 0.08).toFixed(2)}" fill="#FD6219" fill-opacity="${op}"/>`;
  }
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
  <radialGradient id="g" cx="0.85" cy="0.15" r="0.7"><stop offset="0" stop-color="#FD6219" stop-opacity="0.35"/><stop offset="1" stop-color="#FD6219" stop-opacity="0"/></radialGradient>
  <linearGradient id="rim" x1="0" x2="1"><stop offset="0" stop-color="#FD6219" stop-opacity="0"/><stop offset=".5" stop-color="#FF7A1F"/><stop offset="1" stop-color="#FD6219" stop-opacity=".2"/></linearGradient>
</defs>
<rect width="1200" height="630" fill="#050505"/>
<rect width="1200" height="630" fill="url(#g)"/>
<path d="M760 0L1200 300" stroke="url(#rim)" stroke-width="3"/>
${dots}
<rect x="0" y="560" width="1200" height="70" fill="#050505" opacity=".6"/>
<g transform="translate(80 90) scale(0.62)">${mark}</g>
<rect x="245" y="110" width="3" height="110" fill="#FD6219"/>
<text x="275" y="172" font-family="Sora, Segoe UI, Arial, sans-serif" font-weight="800" font-size="62" fill="#fff" letter-spacing="-1">TREASURE <tspan fill="#FD6219">TECH</tspan></text>
<text x="278" y="212" font-family="Sora, Segoe UI, Arial, sans-serif" font-weight="600" font-size="18" fill="#CFCFCF" letter-spacing="7">DESIGN &amp; DEVELOPMENT</text>
<text x="80" y="345" font-family="Sora, Segoe UI, Arial, sans-serif" font-weight="800" font-size="58" fill="#fff" letter-spacing="-1.5">Your vision deserves an</text>
<text x="80" y="412" font-family="Sora, Segoe UI, Arial, sans-serif" font-weight="800" font-size="58" fill="#FD6219" letter-spacing="-1.5">exceptional digital presence.</text>
<text x="80" y="590" font-family="Segoe UI, Arial, sans-serif" font-weight="600" font-size="18" fill="#CFCFCF" letter-spacing="5">WEBSITES  •  CUSTOM SOFTWARE  •  AUTOMATION  •  SEO  •  MULTILINGUAL</text>
</svg>`;
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile("public/og.png");
console.log("og.png written");
