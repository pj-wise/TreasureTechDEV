import { Code2, Globe, Layers, MonitorSmartphone, PenTool, RefreshCw, Search, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import type { IconName } from "@/content/services";
import { cn } from "@/lib/cn";

const icons: Record<IconName, LucideIcon> = {
  monitor: MonitorSmartphone,
  refresh: RefreshCw,
  pen: PenTool,
  code: Code2,
  phone: Smartphone,
  layers: Layers,
  search: Search,
  globe: Globe,
  wrench: Wrench,
};

/** Dark rounded tile with an orange line icon (brand concept service grid). */
export function IconTile({ name, className, size = "md" }: { name: IconName; className?: string; size?: "sm" | "md" }) {
  const Icon = icons[name];
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-grid shrink-0 place-items-center rounded-[10px] border border-line-strong bg-[linear-gradient(160deg,#18181b,#0b0b0d)] text-brand shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] transition-[border-color,box-shadow] duration-300 group-hover:border-brand/70 group-hover:shadow-glow-sm",
        size === "md" ? "size-14" : "size-11",
        className,
      )}
    >
      <Icon className={size === "md" ? "size-6" : "size-5"} strokeWidth={1.6} />
    </span>
  );
}
