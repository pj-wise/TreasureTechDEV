// Bundles src/sw/sw.ts → public/sw.js with a precache manifest of offline-critical assets.
// Runs automatically before `next build` (see package.json "prebuild").
/** @type {import('@serwist/cli').BuildOptions} */
const config = {
  swSrc: "src/sw/sw.ts",
  swDest: "public/sw.js",
  globDirectory: "public",
  globPatterns: ["offline.html", "icons/*.png", "brand/*.svg"],
  globIgnores: ["sw.js", "portfolio/**"],
  injectionPoint: "self.__SW_MANIFEST",
};

export default config;
