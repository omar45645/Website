import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "destructive" | "secondary" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  default:     "bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)] shadow-sm",
  outline:     "border border-[var(--border)] bg-transparent hover:bg-[var(--hover)] text-[var(--text)]",
  ghost:       "bg-transparent hover:bg-[var(--hover)] text-[var(--text)]",
  destructive: "bg-[var(--status-stuck)] text-white hover:opacity-90",
  secondary:   "bg-[var(--surface-2)] text-[var(--text)] hover:bg-[var(--hover)]",
  link:        "underline-offset-4 hover:underline text-[var(--brand)] bg-transparent p-0 h-auto",
}

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  default: "h-9 px-4 py-2 text-sm",
  sm:      "h-7 px-3 text-xs",
  lg:      "h-10 px-6 text-sm",
  icon:    "h-8 w-8",
}

export function Button({
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-md font-medium transition-all duration-150 cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]/40",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
