"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { Sidebar } from "./sidebar";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SearchOverlay } from "@/components/ui/search-overlay";
import { Search, Bell, Settings, LogOut, User } from "lucide-react";
import Link from "next/link";

function UserDropdown() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const userAny = session?.user as any;
  const name = session?.user?.name ?? "User";
  const email = session?.user?.email ?? "";
  const role = (userAny?.role as string) ?? "user";
  const initials = name.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase();

  const handleSignOut = async () => {
    setOpen(false);
    await signOut({ redirect: false });
    router.push("/login");
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex h-8 w-8 items-center justify-center rounded-full text-white text-[11px] font-bold flex-shrink-0 transition-all hover:ring-2 hover:ring-ao-red/30"
        style={{ background: "#B8192D" }}
        aria-label="User menu"
      >
        {initials}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -4 }}
            transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-10 z-50 min-w-[200px] overflow-hidden rounded-xl border border-ao-border bg-ao-card shadow-xl"
            style={{ boxShadow: "0 16px 40px -8px rgba(0,0,0,0.25)" }}
          >
            <div className="border-b border-ao-border px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
                  style={{ background: "#B8192D" }}
                >
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-ao-text">{name}</p>
                  <p className="truncate text-[10px] text-ao-muted">{email}</p>
                </div>
              </div>
              <span
                className="mt-2 inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide"
                style={{
                  background: role === "admin" ? "rgba(184,25,45,0.1)" : "rgba(59,130,246,0.1)",
                  color: role === "admin" ? "#B8192D" : "#3B82F6",
                }}
              >
                {role}
              </span>
            </div>

            <div className="py-1">
              <Link
                href="/settings"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-ao-muted transition-colors hover:bg-ao-card-hover hover:text-ao-text"
              >
                <User size={14} />
                Profile
              </Link>
              <Link
                href="/settings"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-ao-muted transition-colors hover:bg-ao-card-hover hover:text-ao-text"
              >
                <Settings size={14} />
                Settings
              </Link>
            </div>

            <div className="h-px bg-ao-border" />

            <div className="py-1">
              <button
                onClick={handleSignOut}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-[13px] text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-500"
              >
                <LogOut size={14} />
                Sign Out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TopBar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { data: session } = useSession();

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const firstName = session?.user?.name?.split(" ")[0] ?? "Team";
  const dateStr = new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <header className="flex h-14 flex-shrink-0 items-center justify-between border-b border-ao-border bg-ao-surface px-6">
        <div>
          <p className="text-[12px] text-ao-muted">
            {greeting},{" "}
            <span className="font-semibold text-ao-text">{firstName}</span>
          </p>
          <p className="text-[10px] text-ao-muted mt-0.5">{dateStr}</p>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Search */}
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search (Ctrl+K)"
            className="flex items-center gap-2 h-8 rounded-lg border border-ao-border bg-ao-card px-3 text-ao-muted transition-all hover:text-ao-text hover:border-ao-border-h"
          >
            <Search size={13} />
            <span className="hidden md:flex items-center gap-1">
              <kbd className="rounded border border-ao-border bg-ao-surface px-1 font-mono text-[9px] text-ao-subtle">Ctrl</kbd>
              <kbd className="rounded border border-ao-border bg-ao-surface px-1 font-mono text-[9px] text-ao-subtle">K</kbd>
            </span>
          </button>

          {/* Notifications */}
          <button
            aria-label="Notifications"
            className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-ao-border bg-ao-card text-ao-muted transition-all hover:bg-ao-card-hover hover:text-ao-text"
          >
            <Bell size={14} />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-ao-red" />
          </button>

          <ThemeToggle />
          <UserDropdown />
        </div>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/login") return <>{children}</>;

  return (
    <div className="flex h-screen overflow-hidden bg-ao-bg">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
