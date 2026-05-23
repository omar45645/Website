"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2, Plus } from "lucide-react";
import { programs } from "@/lib/tools-data";
import { StatusBadge } from "@/components/shared/status-badge";
import { cn } from "@/lib/utils";
import { Home, Layers, Building2, Package, type LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = { Home, Layers, Building2, Package };
const iconColors: Record<string, string> = {
  Home: "#F97316", Layers: "#8B5CF6", Building2: "#3B82F6", Package: "#10B981",
};

export function ProgramsSection() {
  return (
    <section className="pb-6">
      <div className="mb-8 h-px w-full bg-ao-border" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mb-7 flex items-end justify-between"
      >
        <div>
          <p className="mb-1.5 text-[10px] font-bold tracking-[0.28em] text-ao-red uppercase">
            Built In-House
          </p>
          <h2 className="font-heading text-2xl font-bold text-ao-text">
            Estimating Programs
          </h2>
          <p className="mt-1 text-[13px] text-ao-muted">
            Custom tools developed for Amman office workflows
          </p>
        </div>
        <a
          href="/programs"
          className="flex items-center gap-1.5 text-[12px] font-medium text-ao-muted hover:text-ao-text transition-colors group"
        >
          All programs
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </motion.div>

      {programs.length === 0 ? (
        /* Empty state */
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-dashed border-ao-border bg-ao-card/50 py-14 px-8 text-center"
        >
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{ background: "rgba(184,25,45,0.08)", border: "1.5px dashed rgba(184,25,45,0.25)" }}
          >
            <Code2 className="h-7 w-7 text-ao-red opacity-60" />
          </div>
          <div>
            <p className="font-heading text-[15px] font-semibold text-ao-text mb-1.5">
              No programs yet
            </p>
            <p className="text-[12px] text-ao-muted max-w-xs leading-relaxed">
              Programs you build will appear here automatically. Add them to{" "}
              <code className="rounded bg-ao-red/10 px-1.5 py-0.5 text-[11px] text-ao-red font-mono">
                lib/tools-data.ts
              </code>
            </p>
          </div>
          <a
            href="/programs"
            className="flex items-center gap-1.5 rounded-lg border border-ao-border bg-ao-surface px-4 py-2 text-[12px] font-medium text-ao-muted hover:border-ao-border-h hover:text-ao-text transition-all"
          >
            <Plus className="h-3.5 w-3.5" />
            View Programs page
          </a>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program, i) => {
            const Icon = iconMap[program.icon] ?? Package;
            const color = iconColors[program.icon] ?? "#64748B";
            const disabled = program.status === "coming_soon";
            return (
              <motion.a
                key={program.name}
                href={disabled ? undefined : program.url}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileHover={disabled ? {} : { y: -3, transition: { duration: 0.2 } }}
                className={cn(
                  "group relative flex flex-col gap-5 rounded-2xl border border-ao-border bg-ao-card p-6 shadow-card overflow-hidden",
                  "transition-all duration-250",
                  !disabled && "hover:shadow-[var(--ao-shadow-hover)] hover:border-transparent cursor-pointer",
                  disabled && "opacity-50 cursor-not-allowed"
                )}
              >
                <div className="flex items-center justify-between">
                  <StatusBadge status={program.status} />
                  {!disabled && (
                    <ArrowRight className="h-3.5 w-3.5 text-ao-subtle opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  )}
                </div>
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{ background: `${color}14`, border: `1px solid ${color}28` }}
                >
                  <Icon className="h-6 w-6" style={{ color }} strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="font-heading text-[14px] font-bold text-ao-text">{program.name}</h3>
                  <p className="mt-1.5 text-[12px] text-ao-muted leading-relaxed">{program.description}</p>
                </div>
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `linear-gradient(90deg, transparent, ${color}60, transparent)` }}
                />
              </motion.a>
            );
          })}
        </div>
      )}
    </section>
  );
}
