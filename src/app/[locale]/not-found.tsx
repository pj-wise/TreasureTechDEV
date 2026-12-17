import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { DotWave } from "@/components/ui/decor";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Mark } from "@/components/ui/logo";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section className="relative isolate flex min-h-[85dvh] items-center overflow-hidden pt-[var(--header-h)]">
      <DotWave className="-z-10 bottom-0 h-56 opacity-70" />
      <Mark className="pointer-events-none absolute -right-20 top-20 -z-10 size-[30rem] opacity-[0.06]" />
      <div className="container-x">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <h1 className="mt-6 max-w-3xl text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.02]">{t("title")}</h1>
        <p className="mt-6 max-w-xl text-lg text-fg-2">{t("body")}</p>
        <ButtonLink href="/" size="lg" className="mt-10">
          {t("home")}
        </ButtonLink>
      </div>
    </section>
  );
}
