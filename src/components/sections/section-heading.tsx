import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/motion/reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
  id,
  as: H = "h2",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
  id?: string;
  as?: "h2" | "h3";
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={80}>
        <H id={id} className="mt-6 text-[clamp(2rem,4.4vw,3.6rem)] font-bold leading-[1.05]">
          {title}
        </H>
      </Reveal>
      {intro ? (
        <Reveal delay={140}>
          <p className="mt-6 text-lg leading-relaxed text-fg-2">{intro}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
