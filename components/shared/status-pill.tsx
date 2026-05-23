import { cn } from "@/lib/utils"

export type StatusValue =
  | "done" | "working" | "stuck" | "pending" | "new" | "on_hold"
  | "in_progress" | "todo" | "blocked" | "completed" | "review"

const STATUS_MAP: Record<StatusValue, { label: string; bg: string }> = {
  done:        { label: "Done",           bg: "#00c875" },
  completed:   { label: "Completed",      bg: "#00c875" },
  working:     { label: "Working on it",  bg: "#fdab3d" },
  in_progress: { label: "In Progress",    bg: "#fdab3d" },
  stuck:       { label: "Stuck",          bg: "#e2445c" },
  blocked:     { label: "Blocked",        bg: "#e2445c" },
  pending:     { label: "Pending",        bg: "#784bd1" },
  new:         { label: "New",            bg: "#0086c0" },
  todo:        { label: "To Do",          bg: "#c4c4c4" },
  on_hold:     { label: "On Hold",        bg: "#c4c4c4" },
  review:      { label: "In Review",      bg: "#784bd1" },
}

interface StatusPillProps {
  status: StatusValue
  className?: string
  /** If true, fills the full table cell width */
  fullCell?: boolean
}

export function StatusPill({ status, className, fullCell }: StatusPillProps) {
  const { label, bg } = STATUS_MAP[status] ?? { label: status, bg: "#c4c4c4" }
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-sm text-[11px] font-bold text-white leading-none",
        fullCell ? "w-full py-1.5 px-2" : "px-2.5 py-1",
        className
      )}
      style={{ background: bg }}
    >
      {label}
    </span>
  )
}
