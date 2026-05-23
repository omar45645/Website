"use client";

import { motion } from "framer-motion";
import { Home, Layers, Building2, Package } from "lucide-react";

const departments = [
  { icon: Home,      name: "Roofing Estimating",    desc: "Residential & commercial takeoffs, pricing & bid preparation",   color: "#F97316" },
  { icon: Layers,    name: "Siding Estimating",      desc: "Material calculations, pricing models & bid preparation",         color: "#8B5CF6" },
  { icon: Building2, name: "Commercial Estimating",  desc: "Large-scale projects with advanced technical accuracy",           color: "#3B82F6" },
  { icon: Package,   name: "JDS / Pick Ticket",      desc: "Folder preparation, quantities & material specifications",        color: "#10B981" },
];

export function Departments() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="mb-8 flex items-center gap-4"
      >
        <div className="h-px flex-1 bg-ao-border" />
        <span className="font-heading text-[10px] font-semibold tracking-[0.3em] text-ao-muted uppercase">
          Core Departments
        </span>
        <div className="h-px flex-1 bg-ao-border" />
      </motion.div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {departments.map((dept, i) => {
          const Icon = dept.icon;
          return (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: i * 0.07 }}
              className="group relative flex items-start gap-4 rounded-2xl border border-ao-border bg-ao-card p-5 shadow-card transition-all duration-200 hover:border-ao-border-h hover:shadow-[var(--ao-shadow-hover)]"
            >
              {/* Color accent bar */}
              <div
                className="absolute left-0 inset-y-4 w-[3px] rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ background: dept.color }}
              />

              <div
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl transition-colors duration-200"
                style={{ background: `${dept.color}14`, border: `1px solid ${dept.color}28` }}
              >
                <Icon className="h-4.5 w-4.5" style={{ color: dept.color }} strokeWidth={1.8} />
              </div>

              <div className="min-w-0">
                <p className="font-heading text-[13px] font-semibold text-ao-text">{dept.name}</p>
                <p className="mt-1 text-[11px] text-ao-muted leading-relaxed">{dept.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
