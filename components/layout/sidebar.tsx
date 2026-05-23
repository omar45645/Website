"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  LayoutDashboard,
  Wrench,
  Code2,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  adminOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard",           href: "/",         icon: LayoutDashboard },
  { label: "Tools & Resources",   href: "/tools",    icon: Wrench },
  { label: "Estimating Programs", href: "/programs", icon: Code2 },
]

const BOTTOM_NAV: NavItem[] = [
  { label: "Settings", href: "/settings", icon: Settings, adminOnly: true },
]

function NavLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className={cn(
        "group relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-150",
        isActive
          ? "text-[var(--brand)] bg-[var(--brand-soft)]"
          : "text-ao-muted hover:text-ao-text hover:bg-ao-card-hover"
      )}
    >
      {isActive && (
        <div className="absolute left-0 top-1 bottom-1 w-[3px] rounded-r-full bg-[var(--brand)]" />
      )}
      <Icon
        size={15}
        strokeWidth={isActive ? 2 : 1.5}
        className="flex-shrink-0 transition-colors"
      />
      <span className="flex-1 truncate">{item.label}</span>
    </Link>
  );
}

export function Sidebar() {
  const { data: session } = useSession();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const userAny = session?.user as any;
  const name    = session?.user?.name ?? "Amman Team";
  const role    = (userAny?.role as string) ?? "user";
  const initials = name.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <aside className="flex h-screen w-[220px] flex-shrink-0 flex-col border-r border-ao-border bg-ao-surface overflow-hidden">
      {/* Logo strip */}
      <div className="flex h-14 flex-shrink-0 items-center px-4 bg-white border-b border-ao-border">
        <Image
          src="/ao-logo.png"
          alt="Alpha Omega Construction Group"
          width={140}
          height={40}
          className="h-9 w-auto object-contain"
          priority
          unoptimized
        />
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-0.5">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}

        <div className="my-2 border-t border-ao-border" />

        {BOTTOM_NAV.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}
      </nav>

      {/* User footer */}
      <div className="flex-shrink-0 border-t border-ao-border px-3 py-3">
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
            style={{ background: "var(--brand)" }}
          >
            {initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold text-ao-text">{name}</p>
            <p className="truncate text-[10px] capitalize text-ao-muted">{role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
