import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "secondary"
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide",
        variant === "default"   && "bg-[var(--brand-soft)] text-[var(--brand)]",
        variant === "outline"   && "border border-[var(--border)] text-[var(--muted)]",
        variant === "secondary" && "bg-[var(--surface-2)] text-[var(--muted)]",
        className
      )}
      {...props}
    />
  )
}
