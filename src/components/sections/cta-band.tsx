import { Mail, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import type { AppPathname } from "@/i18n/routing";
import { ButtonLink } from "@/components/ui/button";
import { DotWave } from "@/components/ui/decor";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Mark } from "@/components/ui/logo";
import { Reveal } from "@/components/motion/reveal";

/** Bold closing band: headline, CTAs, and direct phone / email. */
export async function CtaBand({
  eyebrow,
  title,
  body,
  primary,
  secondary,
  secondaryHref = "/pricing",
}: {
  eyebrow?: string;
  title: string;
  body: string;
  primary?: string;
  secondary?: string;
  secondaryHref?: AppPathname;
}) {
  const t = await getTranslations("common");
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden border-t border-line">
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgb(253_98_25/0.22),transparent_70%)]" />
      <DotWave className="-z-10 bottom-0 h-72 opacity-80" />
      <Mark className="pointer-events-none absolute -right-24 top-10 -z-10 size-[28rem] opacity-[0.05] md:size-[40rem]" />
      <div className="container-x section-y">
        <div className="mx-auto max-w-4xl text-center">
          {eyebrow ? (
            <Reveal>
              <Eyebrow className="justify-center">{eyebrow}</Eyebrow>
            </Reveal>
          ) : null}
          <Reveal delay={80}>
            <h2 id="cta-title" className="mt-6 text-[clamp(2.1rem,5vw,4.25rem)] font-bold leading-[1.04]">
              {title}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-fg-2">{body}</p>
          </Reveal>
          <Reveal delay={200} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="/contact" size="lg">
              {primary ?? t("startProject")}
            </ButtonLink>
            {secondary ? (
              <ButtonLink href={secondaryHref} variant="outline" size="lg" arrow={false}>
                {secondary}
              </ButtonLink>
            ) : null}
          </Reveal>
          <Reveal delay={260} className="mx-auto mt-12 flex max-w-xl flex-col items-center justify-center gap-4 text-lg sm:flex-row sm:gap-0">
            <a href={`tel:${site.phoneE164}`} className="flex min-h-11 items-center gap-3 px-6 text-white hover:text-brand">
              <Phone aria-hidden className="size-5 text-brand" />
              {site.phone}
            </a>
            <span aria-hidden className="hidden h-8 w-px bg-brand sm:block" />
            <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 px-6 text-white hover:text-brand">
              <Mail aria-hidden className="size-5 text-brand" />
              {site.email}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
