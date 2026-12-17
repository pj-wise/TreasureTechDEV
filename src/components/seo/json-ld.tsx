import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { pricing } from "@/content/pricing";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/urls";

function JsonLd({ data }: { data: unknown }) {
  // `<` is escaped so content can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Site-wide ProfessionalService (a LocalBusiness subtype) + WebSite graph. */
export async function OrganizationJsonLd({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "meta" });
  const s = await getTranslations({ locale, namespace: "services.items" });
  const p = await getTranslations({ locale, namespace: "pricing" });
  const id = `${site.url}/#business`;
  const offer = (name: string, price: number, extra: Record<string, unknown> = {}) => ({
    "@type": "Offer",
    name,
    price,
    priceCurrency: pricing.currency,
    ...extra,
  });

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": id,
        name: site.name,
        legalName: site.legalName,
        description: t("home.description"),
        url: absoluteUrl(locale, "/"),
        email: site.email,
        telephone: site.phoneE164,
        logo: `${site.url}/icons/icon-512.png`,
        image: `${site.url}/og.png`,
        priceRange: "$$",
        address: { "@type": "PostalAddress", ...site.address },
        areaServed: site.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
        knowsLanguage: ["en", "es", "zh-CN"],
        knowsAbout: [
          "Web design",
          "Website development",
          "Custom software development",
          "Mobile application development",
          "Business process automation",
          "Search engine optimization",
          "Multilingual website development",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: site.phoneE164,
          email: site.email,
          availableLanguage: ["English", "Spanish", "Chinese"],
        },
        ...(site.social.length ? { sameAs: site.social } : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: s("web.title"),
          itemListElement: [
            offer(p("remake.title"), pricing.remake.price),
            offer(p("maintenance.monthly.title"), pricing.maintenance.monthly, {
              priceSpecification: { "@type": "UnitPriceSpecification", price: pricing.maintenance.monthly, priceCurrency: pricing.currency, unitCode: "MON" },
            }),
            offer(p("maintenance.hourly.title"), pricing.maintenance.hourly, {
              priceSpecification: { "@type": "UnitPriceSpecification", price: pricing.maintenance.hourly, priceCurrency: pricing.currency, unitCode: "HUR" },
            }),
            ...(["starter", "business", "growth"] as const).map((tier) => ({
              "@type": "Offer",
              name: p(`custom.tiers.${tier}.title`),
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: pricing.custom[tier].min,
                maxPrice: pricing.custom[tier].max,
                priceCurrency: pricing.currency,
              },
            })),
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: locale,
        publisher: { "@id": id },
      },
    ],
  };
  return <JsonLd data={data} />;
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
      }}
    />
  );
}

export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
      }}
    />
  );
}
