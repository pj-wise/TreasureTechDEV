import { cn } from "@/lib/cn";

/**
 * Orange dotted "particle wave" from the brand concept — pure SVG, generated at build time.
 * Two rows of identical tiles let it drift seamlessly (disabled with reduced motion).
 */
function waveDots(width: number, height: number) {
  const dots: string[] = [];
  const cols = 120;
  const rows = 22;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const x = (c / cols) * width;
      const t = (c / cols) * Math.PI * 2;
      const base = height * 0.55 + Math.sin(t * 1 + r * 0.18) * height * 0.18 + Math.cos(t * 2 - r * 0.1) * height * 0.06;
      const y = base + r * (height * 0.022) * (1 + r * 0.03);
      if (y > height) continue;
      const depth = r / rows;
      const radius = (0.6 + depth * 1.5).toFixed(2);
      const op = (0.15 + (1 - Math.abs(Math.sin(t + r * 0.2))) * 0.7 * (1 - depth * 0.5)).toFixed(2);
      dots.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius}" fill-opacity="${op}"/>`);
    }
  }
  return dots.join("");
}
const W = 1600;
const H = 320;
const DOTS = waveDots(W, H);

export function DotWave({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 overflow-hidden", className)}>
      <div className="wave-drift flex w-[200%] motion-reduce:animate-none">
        {[0, 1].map((i) => (
          <svg key={i} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-full w-1/2 shrink-0" fill="#FD6219">
            <g dangerouslySetInnerHTML={{ __html: DOTS }} />
          </svg>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}

/** Glowing laptop lid edge + keyboard light, abstracted from the concept's hero photograph. */
export function LaptopGlow({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute", className)}>
      <svg viewBox="0 0 800 640" className="h-full w-full" fill="none">
        <defs>
          <linearGradient id="lid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2a2a2e" />
            <stop offset="0.55" stopColor="#141416" />
            <stop offset="1" stopColor="#0a0a0b" />
          </linearGradient>
          <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FD6219" stopOpacity="0" />
            <stop offset="0.35" stopColor="#FF7A1F" />
            <stop offset="0.8" stopColor="#FD6219" />
            <stop offset="1" stopColor="#C94A11" stopOpacity="0.2" />
          </linearGradient>
          <radialGradient id="spill" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FD6219" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FD6219" stopOpacity="0" />
          </radialGradient>
          <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <pattern id="keys" width="46" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(28) skewX(-18)">
            <rect x="3" y="3" width="38" height="22" rx="4" fill="#111113" stroke="#FD6219" strokeOpacity="0.35" />
          </pattern>
        </defs>
        {/* lid */}
        <path d="M180 0H800V300L360 0Z" fill="url(#lid)" />
        <path d="M360 0L800 300" stroke="url(#rim)" strokeWidth="3" />
        <path d="M360 0L800 300" stroke="#FD6219" strokeWidth="14" strokeOpacity="0.5" filter="url(#blur)" />
        {/* deck with keyboard */}
        <path d="M800 330L420 70L360 110L800 420Z" fill="#0d0d0f" />
        <path d="M800 340L440 92L392 124L800 400Z" fill="url(#keys)" opacity="0.9" />
        <path d="M800 420L360 110" stroke="url(#rim)" strokeWidth="2" strokeOpacity="0.8" />
        <ellipse cx="640" cy="290" rx="220" ry="120" fill="url(#spill)" />
        <path d="M800 440L330 128" stroke="#FD6219" strokeWidth="18" strokeOpacity="0.35" filter="url(#blur)" />
      </svg>
    </div>
  );
}

/** Faint oversized "T" brackets on the left edge (concept background). */
export function TWatermark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 600" className={cn("pointer-events-none absolute text-brand", className)} fill="currentColor">
      {[0, 150, 300, 450].map((y) => (
        <path key={y} d={`M0 ${y + 10}H96L84 ${y + 30}H34V${y + 120}L18 ${y + 104}V${y + 30}H0Z`} opacity="0.09" />
      ))}
    </svg>
  );
}
