"use client";

import { motion } from "framer-motion";
import { Code2, Plus, Rocket } from "lucide-react";
import { programs } from "@/lib/tools-data";
import { StatusBadge } from "@/components/shared/status-badge";
import { cn } from "@/lib/utils";
import { Home, Layers, Building2, Package, type LucideIcon, ArrowRight } from "lucide-react";

const iconMap: Record<string, LucideIcon> = { Home, Layers, Building2, Package };
const iconColors: Record<string, string> = {
  Home: "#F97316",
  Layers: "#8B5CF6",
  Building2: "#3B82F6",
  Package: "#10B981",
};

const steps = [
  { step: "1", title: "Build your Python program", desc: "Develop and test it locally." },
  { step: "2", title: "Host or expose it", desc: "Run locally, on a server, or deploy to the web." },
  { step: "3", title: "Add it here", desc: 'Add an entry to lib/tools-data.ts and it appears instantly.' },
];

export default function ProgramsPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mb-10"
      >
        <p className="text-[10px] font-bold tracking-[0.28em] text-ao-red uppercase mb-1.5">
          Built In-House
        </p>
        <h1 className="font-heading text-2xl font-bold text-ao-text">
          Estimating Programs
        </h1>
        <p className="mt-1 text-[13px] text-ao-muted max-w-xl">
          Custom Python tools for Alpha Omega Amman&rsquo;s estimating workflows.
          Programs appear here automatically when added.
        </p>
      </motion.div>

      {programs.length === 0 ? (
        /* ── Empty state ── */
        <div className="space-y-6">
          {/* Hero empty state */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="flex flex-col items-center justify-center gap-6 rounded-2xl border border-dashed border-ao-border bg-ao-card py-20 px-8 text-center"
          >
            <div
              className="flex h-20 w-20 items-center justify-center rounded-2xl"
              style={{ background: "rgba(184,25,45,0.08)", border: "2px dashed rgba(184,25,45,0.22)" }}
            >
              <Code2 className="h-9 w-9 text-ao-red opacity-50" />
            </div>
            <div className="max-w-sm">
              <h2 className="font-heading text-[18px] font-bold text-ao-text mb-2">
                No programs yet
              </h2>
              <p className="text-[13px] text-ao-muted leading-relaxed">
                This section is ready and waiting. Build your first Python estimating tool and add it below — it will show up here instantly.
              </p>
            </div>
          </motion.div>

          {/* How to add */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="rounded-2xl border border-ao-border bg-ao-card p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <Rocket className="h-4 w-4 text-ao-red" />
              <h3 className="font-heading text-[14px] font-semibold text-ao-text">
                How to add a program
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-6">
              {steps.map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex gap-3"
                >
                  <div
                    className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
                    style={{ background: "#B8192D" }}
                  >
                    {s.step}
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-ao-text">{s.title}</p>
                    <p className="text-[11px] text-ao-muted mt-0.5">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Code snippet */}
            <div className="rounded-xl border border-ao-border bg-ao-surface p-4 font-mono text-[12px] leading-relaxed text-ao-muted overflow-x-auto">
              <span className="text-ao-subtle">{"// "}</span>
              <span>lib/tools-data.ts</span>
              <br /><br />
              <span className="text-ao-subtle">{"export const programs: Program[] = ["}</span>
              <br />
              <span className="ml-4">{"{"}</span>
              <br />
              <span className="ml-8">name: </span>
              <span className="text-ao-red">&quot;My Program&quot;</span>
              <span>,</span>
              <br />
              <span className="ml-8">description: </span>
              <span className="text-ao-red">&quot;What it does…&quot;</span>
              <span>,</span>
              <br />
              <span className="ml-8">status: </span>
              <span className="text-ao-red">&quot;live&quot;</span>
              <span className="text-ao-subtle"> {" // or in_development / coming_soon"}</span>
              <span>,</span>
              <br />
              <span className="ml-8">url: </span>
              <span className="text-ao-red">&quot;http://localhost:5000&quot;</span>
              <span>,</span>
              <br />
              <span className="ml-8">icon: </span>
              <span className="text-ao-red">&quot;Home&quot;</span>
              <span className="text-ao-subtle"> {" // Home | Layers | Building2 | Package"}</span>
              <span>,</span>
              <br />
              <span className="ml-4">{"}"}</span>
              <br />
              <span className="text-ao-subtle">{"];"}</span>
            </div>
          </motion.div>
        </div>
      ) : (
        /* ── Programs grid (when you have programs) ── */
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {programs.map((program, i) => {
            const Icon = iconMap[program.icon] ?? Package;
            const color = iconColors[program.icon] ?? "#64748B";
            const disabled = program.status === "coming_soon";
            return (
              <motion.a
                key={program.name}
                href={disabled ? undefined : program.url}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: i * 0.07 }}
                whileHover={disabled ? {} : { y: -4 }}
                className={cn(
                  "group relative flex flex-col gap-5 rounded-2xl border border-ao-border bg-ao-card p-6 shadow-card overflow-hidden",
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

          {/* Add placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: programs.length * 0.07 }}
            className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-ao-border bg-ao-card/40 p-6 text-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-dashed border-ao-border">
              <Plus className="h-5 w-5 text-ao-muted" />
            </div>
            <p className="text-[13px] font-medium text-ao-muted">New Program</p>
            <p className="text-[11px] text-ao-subtle">
              Add to{" "}
              <code className="text-ao-red bg-ao-red/10 px-1 py-0.5 rounded text-[10px]">
                lib/tools-data.ts
              </code>
            </p>
          </motion.div>
        </div>
      )}
    </div>
  );
}
