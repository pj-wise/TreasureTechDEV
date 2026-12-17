/**
 * Pricing figures used in structured data (JSON-LD Offers) and tests.
 * Display copy (including the formatted prices) lives in src/messages/*.json → `pricing`.
 * If you change a price, update BOTH this file and the three message files —
 * `npm test` will fail if they drift apart.
 */
export const pricing = {
  remake: { price: 500, hostingPerYear: 25, maxPages: 5 },
  maintenance: { monthly: 45, hourly: 60 },
  custom: {
    starter: { min: 750, max: 1200 },
    business: { min: 1500, max: 2500 },
    growth: { min: 3000, max: 4500 },
  },
  currency: "USD",
} as const;

export const customTiers = ["starter", "business", "growth"] as const;
