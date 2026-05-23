import { cn } from "@/lib/utils";
import type { ProgramStatus } from "@/lib/tools-data";

const config: Record<
  ProgramStatus,
  { label: string; className: string; dot: string }
> = {
  live: {
    label: "Live",
    className: "bg-emerald-950 text-emerald-400 border-emerald-800",
    dot: "bg-emerald-400",
  },
  in_development: {
    label: "In Development",
    className: "bg-amber-950 text-amber-400 border-amber-800",
    dot: "bg-amber-400",
  },
  coming_soon: {
    label: "Coming Soon",
    className: "bg-ao-card text-ao-muted border-ao-border",
    dot: "bg-ao-muted",
  },
};

export function StatusBadge({ status }: { status: ProgramStatus }) {
  const { label, className, dot } = config[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase",
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dot)} />
      {label}
    </span>
  );
}
