import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex h-8 w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[13px] text-[var(--text)] placeholder:text-[var(--muted)] transition-colors outline-none",
          "focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"
