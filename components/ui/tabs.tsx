"use client"
import * as React from "react"
import { cn } from "@/lib/utils"

interface TabsContextValue { active: string; setActive: (v: string) => void }
const TabsCtx = React.createContext<TabsContextValue>({ active: "", setActive: () => {} })

export function Tabs({ defaultValue, children, className }: { defaultValue: string; children: React.ReactNode; className?: string }) {
  const [active, setActive] = React.useState(defaultValue)
  return (
    <TabsCtx.Provider value={{ active, setActive }}>
      <div className={cn("w-full", className)}>{children}</div>
    </TabsCtx.Provider>
  )
}

export function TabsList({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1 border-b border-[var(--border)] mb-6", className)}>
      {children}
    </div>
  )
}

export function TabsTrigger({ value, children }: { value: string; children: React.ReactNode }) {
  const { active, setActive } = React.useContext(TabsCtx)
  const isActive = active === value
  return (
    <button
      onClick={() => setActive(value)}
      className={cn(
        "px-3 py-2 text-[13px] font-medium border-b-2 -mb-px transition-colors cursor-pointer",
        isActive
          ? "border-[var(--brand)] text-[var(--brand)]"
          : "border-transparent text-[var(--muted)] hover:text-[var(--text)]"
      )}
    >
      {children}
    </button>
  )
}

export function TabsContent({ value, children, className }: { value: string; children: React.ReactNode; className?: string }) {
  const { active } = React.useContext(TabsCtx)
  if (active !== value) return null
  return <div className={cn(className)}>{children}</div>
}
