"use client"

import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Sun, Moon, LogOut, User, Palette, Zap, Shield } from "lucide-react"

interface SectionCardProps {
  title: string
  description?: string
  icon: React.ElementType
  iconColor?: string
  children: React.ReactNode
  index?: number
}

function SectionCard({ title, description, icon: Icon, iconColor = "#B8192D", children, index = 0 }: SectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-2xl border border-ao-border bg-ao-card shadow-card"
    >
      <div className="flex items-center gap-3 border-b border-ao-border px-6 py-4">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-lg"
          style={{ background: `${iconColor}18` }}
        >
          <Icon size={15} style={{ color: iconColor }} />
        </div>
        <div>
          <h2 className="font-heading text-[15px] font-semibold text-ao-text">{title}</h2>
          {description && (
            <p className="text-[11px] text-ao-muted mt-0.5">{description}</p>
          )}
        </div>
      </div>
      <div className="px-6 py-5">{children}</div>
    </motion.div>
  )
}

export default function SettingsPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [signingOut, setSigningOut] = useState(false)

  useEffect(() => setMounted(true), [])

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const userAny = session?.user as any
  const avatar = userAny?.avatar as string | undefined
  const name = session?.user?.name ?? "User"
  const email = session?.user?.email ?? ""
  const role = (userAny?.role as string) ?? "user"

  const initials =
    avatar ??
    name
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase()

  const handleSignOut = async () => {
    setSigningOut(true)
    await signOut({ redirect: false })
    router.push("/login")
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-8"
      >
        <h1 className="font-heading text-[26px] font-bold text-ao-text">Settings</h1>
        <p className="mt-1 text-[13px] text-ao-muted">
          Manage your account, preferences, and workspace configuration.
        </p>
      </motion.div>

      <div className="mx-auto max-w-2xl space-y-5">
        {/* Profile Section */}
        <SectionCard
          title="Profile"
          description="Your identity in the portal"
          icon={User}
          iconColor="#3B82F6"
          index={0}
        >
          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-lg"
              style={{
                background: "linear-gradient(135deg, #B8192D 0%, #8B1220 100%)",
                boxShadow: "0 4px 16px -4px rgba(184,25,45,0.4)",
              }}
            >
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-heading text-[17px] font-bold text-ao-text truncate">{name}</p>
              <p className="text-[12px] text-ao-muted truncate">{email}</p>
              <span
                className="mt-1.5 inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                style={{
                  background: role === "admin" ? "rgba(184,25,45,0.1)" : "rgba(59,130,246,0.1)",
                  color: role === "admin" ? "#B8192D" : "#3B82F6",
                }}
              >
                {role}
              </span>
            </div>
          </div>

          <div className="mt-4 rounded-xl p-3 text-[11px] text-ao-muted"
            style={{ background: "var(--ao-red-dim)", border: "1px solid var(--ao-border)" }}>
            <strong className="text-ao-text">Demo mode:</strong> Profile editing is not available in demo mode.
            Connect to a database to enable full profile management.
          </div>
        </SectionCard>

        {/* Appearance Section */}
        <SectionCard
          title="Appearance"
          description="Customize how the portal looks"
          icon={Palette}
          iconColor="#8B5CF6"
          index={1}
        >
          {mounted && (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[13px] font-medium text-ao-text">Theme</p>
                <p className="text-[11px] text-ao-muted mt-0.5">
                  Currently using{" "}
                  <span className="font-medium text-ao-text capitalize">{theme ?? "dark"}</span> mode
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-ao-border bg-ao-surface p-1">
                <button
                  onClick={() => setTheme("light")}
                  className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-medium transition-all duration-150"
                  style={
                    theme === "light"
                      ? { background: "#B8192D", color: "#fff" }
                      : { color: "var(--ao-muted)" }
                  }
                >
                  <Sun size={13} />
                  Light
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-medium transition-all duration-150"
                  style={
                    theme === "dark"
                      ? { background: "#B8192D", color: "#fff" }
                      : { color: "var(--ao-muted)" }
                  }
                >
                  <Moon size={13} />
                  Dark
                </button>
              </div>
            </div>
          )}
        </SectionCard>

        {/* Quick Launch Section */}
        <SectionCard
          title="Quick Launch"
          description="My Workspace configuration"
          icon={Zap}
          iconColor="#F59E0B"
          index={2}
        >
          <p className="text-[13px] text-ao-text">
            Your workspace selection is stored locally in your browser.
          </p>
          <p className="mt-1.5 text-[12px] text-ao-muted">
            Use the <strong className="text-ao-text">Customize</strong> button on the dashboard to
            add or remove tools from your Quick Launch workspace. Changes are saved automatically in{" "}
            <code
              className="rounded px-1.5 py-0.5 font-mono text-[11px]"
              style={{ background: "var(--ao-border)", color: "var(--ao-text)" }}
            >
              localStorage
            </code>
            .
          </p>
          <button
            onClick={() => {
              try {
                localStorage.removeItem("ao-workspace-v1")
                window.location.reload()
              } catch {}
            }}
            className="mt-4 rounded-xl border border-ao-border px-4 py-2 text-[12px] font-medium text-ao-muted transition-colors hover:border-ao-border-h hover:text-ao-text"
          >
            Reset to defaults
          </button>
        </SectionCard>

        {/* Account / Danger Zone */}
        <SectionCard
          title="Account"
          description="Authentication and session management"
          icon={Shield}
          iconColor="#EF4444"
          index={3}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[13px] font-medium text-ao-text">Sign out</p>
              <p className="text-[11px] text-ao-muted mt-0.5">
                You will be redirected to the login page.
              </p>
            </div>
            <button
              onClick={handleSignOut}
              disabled={signingOut}
              className="flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-semibold text-white transition-all duration-150 disabled:opacity-60"
              style={{
                background: "linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)",
                boxShadow: "0 4px 12px -4px rgba(239,68,68,0.35)",
              }}
              onMouseEnter={(e) => {
                if (!signingOut) {
                  ;(e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"
                  ;(e.currentTarget as HTMLElement).style.boxShadow = "0 6px 16px -4px rgba(239,68,68,0.45)"
                }
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.transform = "translateY(0)"
                ;(e.currentTarget as HTMLElement).style.boxShadow = "0 4px 12px -4px rgba(239,68,68,0.35)"
              }}
            >
              <LogOut size={13} />
              {signingOut ? "Signing out…" : "Sign Out"}
            </button>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
