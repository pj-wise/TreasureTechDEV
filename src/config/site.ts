/**
 * Business facts used across the UI, metadata and structured data.
 * Edit here — nothing else hard-codes these values.
 */
export const site = {
  name: "Treasure Tech",
  legalName: "Treasure Tech Design & Development",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://treasuretech.dev").replace(/\/$/, ""),
  email: "info@treasuretech.dev",
  phone: "847-809-9721",
  phoneE164: "+18478099721",
  /** Regions served — used for LocalBusiness `areaServed`. Add a street address in `address` if one becomes public. */
  areaServed: ["California", "United States"],
  address: { addressRegion: "CA", addressCountry: "US" } as const,
  themeColor: "#050505",
  brandOrange: "#FD6219",
  /** Social profiles (used in JSON-LD `sameAs`). Leave empty until real profiles exist. */
  social: [] as string[],
} as const;
