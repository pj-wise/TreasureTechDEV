import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { site } from "@/config/site";
import { isLocale, locales } from "@/i18n/routing";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { ServiceWorkerRegistration } from "@/components/pwa/sw-registration";
import { OrganizationJsonLd } from "@/components/seo/json-ld";
import "../globals.css";

const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-sora", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await rootLocale();
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(site.url),
    title: { default: t("home.title"), template: `%s · ${site.name}` },
    description: t("home.description"),
    applicationName: site.name,
    authors: [{ name: site.legalName }],
    creator: site.legalName,
    formatDetection: { telephone: true, email: true },
    appleWebApp: { capable: true, title: site.name, statusBarStyle: "black-translucent" },
    category: "technology",
    robots: { index: true, follow: true, "max-image-preview": "large" },
  };
}

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!isLocale(locale)) notFound();
  const messages = await getMessages();
  const t = await getTranslations("a11y");
  // Only the namespaces client components need are serialized to the browser.
  const clientMessages = { a11y: messages.a11y, nav: messages.nav, language: messages.language, common: messages.common };

  return (
    <html lang={locale} className={`${sora.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 bg-brand px-4 py-3 font-display text-sm font-semibold text-ink transition-transform focus:translate-y-0"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <MobileCtaBar />
          <SmoothScroll />
          <ServiceWorkerRegistration />
        </NextIntlClientProvider>
        <OrganizationJsonLd locale={locale} />
      </body>
    </html>
  );
}
