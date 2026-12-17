import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { Mail, Phone } from "lucide-react";
import { site } from "@/config/site";
import { currentLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/urls";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await currentLocale(), "contact");
}

export default async function ContactPage() {
  const locale = await currentLocale();
  const t = await getTranslations("contact");
  const nav = await getTranslations("nav");
  const messages = await getMessages();
  const steps = t.raw("direct.steps") as string[];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: nav("home"), url: absoluteUrl(locale, "/") },
          { name: nav("contact"), url: absoluteUrl(locale, "/contact") },
        ]}
      />
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} intro={t("hero.intro")} />
      <section className="container-x grid gap-14 pb-28 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <h2 className="text-2xl font-bold">{t("direct.title")}</h2>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="label text-muted">{t("direct.phoneLabel")}</dt>
                <dd className="mt-2">
                  <a href={`tel:${site.phoneE164}`} className="group inline-flex min-h-11 items-center gap-3 font-display text-2xl font-semibold text-white hover:text-brand">
                    <Phone aria-hidden className="size-5 text-brand" />
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-muted">{t("direct.emailLabel")}</dt>
                <dd className="mt-2">
                  <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-3 break-all font-display text-xl font-semibold text-white hover:text-brand">
                    <Mail aria-hidden className="size-5 shrink-0 text-brand" />
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-12 border-t border-line pt-8">
              <h3 className="label text-white">{t("direct.responseTitle")}</h3>
              <ol className="mt-6 space-y-5">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-4 text-fg-2">
                    <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full border border-brand font-display text-xs font-bold text-brand">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </aside>
        <Reveal delay={100} className="lg:col-span-8">
          <NextIntlClientProvider locale={locale} messages={{ contact: { form: (messages.contact as { form: unknown }).form } }}>
            <ContactForm />
          </NextIntlClientProvider>
        </Reveal>
      </section>
    </>
  );
}
