import { cn } from "@/lib/utils"

export type PriorityValue = "low" | "medium" | "high" | "urgent"

const PRIORITY_MAP: Record<PriorityValue, { color: string; label: string }> = {
  low:    { color: "#c4c4c4", label: "Low" },
  medium: { color: "#0086c0", label: "Medium" },
  high:   { color: "#fdab3d", label: "High" },
  urgent: { color: "#e2445c", label: "Urgent" },
}

export function PriorityDot({ priority, showLabel = false, className }: { priority: PriorityValue; showLabel?: boolean; className?: string }) {
  const { color, label } = PRIORITY_MAP[priority] ?? { color: "#c4c4c4", label: priority }
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span
        className="h-2 w-2 flex-shrink-0 rounded-full"
        style={{ background: color }}
        title={label}
      />
      {showLabel && <span className="text-[12px] text-[var(--muted)]">{label}</span>}
    </span>
  )
}
