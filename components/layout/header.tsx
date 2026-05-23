"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { AOBadge } from "@/components/ui/ao-logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navLinks = [
  { label: "Dashboard", href: "/" },
  { label: "Tools",     href: "/tools" },
  { label: "Programs",  href: "/programs" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-ao-border bg-ao-surface/90 backdrop-blur-xl transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-3 group">
          <AOBadge size={36} />
          <div className="hidden sm:block leading-none">
            <p className="font-heading text-[11px] font-bold tracking-[0.22em] text-ao-text uppercase">
              Alpha Omega
            </p>
            <p className="text-[9px] tracking-[0.18em] text-ao-muted uppercase mt-0.5">
              Construction Group, Inc.
            </p>
          </div>
        </Link>

        {/* ── Nav ── */}
        <nav className="flex items-center">
          {navLinks.map(({ label, href }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "relative px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-150",
                  active ? "text-ao-text" : "text-ao-muted hover:text-ao-text"
                )}
              >
                {active && (
                  <span className="absolute inset-x-2 -bottom-px h-px rounded-full bg-ao-red" />
                )}
                {label}
              </Link>
            );
          })}
        </nav>

        {/* ── Right cluster ── */}
        <div className="flex items-center gap-3">
          {/* Online dot */}
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-ao-border bg-ao-card px-3 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[10px] font-semibold tracking-[0.18em] text-ao-muted uppercase">
              Amman Office
            </span>
          </div>
          <ThemeToggle />
        </div>

      </div>
    </header>
  );
}
