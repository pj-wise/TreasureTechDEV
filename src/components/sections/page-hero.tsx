import { AccentBar, Eyebrow } from "@/components/ui/eyebrow";
import { DotWave, TWatermark } from "@/components/ui/decor";
import { Reveal } from "@/components/motion/reveal";

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children?: React.ReactNode }) {
  return (
    <section className="noise relative isolate overflow-hidden pb-20 pt-[calc(var(--header-h)+4.5rem)] md:pb-28 md:pt-[calc(var(--header-h)+7rem)]">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-brand/15 blur-[140px]" />
      <TWatermark className="-left-4 top-24 -z-10 hidden h-[34rem] md:block" />
      <DotWave className="-z-10 bottom-0 h-40 opacity-40" />
      <div className="container-x">
        <Reveal load>
          <Eyebrow rule>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal load delay={80}>
          <h1 className="mt-7 max-w-5xl text-[clamp(2.5rem,6.2vw,5.5rem)] font-bold leading-[1.02]">{title}</h1>
        </Reveal>
        <Reveal load delay={160}>
          <AccentBar className="mt-8" />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-2 md:text-xl">{intro}</p>
        </Reveal>
        {children ? <Reveal load delay={240}>{children}</Reveal> : null}
      </div>
    </section>
  );
}
