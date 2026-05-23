"use client";

import { motion } from "framer-motion";
import { ToolsGrid } from "@/components/dashboard/tools-grid";
import { QuickLaunch } from "@/components/dashboard/quick-launch";
import { tools } from "@/lib/tools-data";
import { Wrench, CheckCircle, MapPin } from "lucide-react";

interface StatCardProps {
  value: string | number;
  label: string;
  sub: string;
  icon: React.ElementType;
  accent: string;
  index: number;
}

function StatCard({ value, label, sub, icon: Icon, accent, index }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.42, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-xl border border-ao-border bg-ao-card transition-all duration-200 hover:-translate-y-0.5"
      style={{ boxShadow: "var(--ao-shadow-card)" }}
    >
      <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-xl" style={{ background: accent }} />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(ellipse at top right, ${accent}09 0%, transparent 65%)` }}
      />
      <div className="px-5 py-5 pl-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[9px] font-bold tracking-[0.22em] uppercase mb-2 text-ao-muted">{label}</p>
            <p className="font-heading text-[28px] font-bold leading-none text-ao-text">{value}</p>
            <p className="mt-1.5 text-[11px] text-ao-muted">{sub}</p>
          </div>
          <div
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-110"
            style={{ background: `${accent}14` }}
          >
            <Icon size={17} style={{ color: accent }} />
          </div>
        </div>
      </div>
      <div
        className="absolute bottom-0 left-6 right-6 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}60, transparent)` }}
      />
    </motion.div>
  );
}

export default function DashboardPage() {
  return (
    <div className="p-6 lg:p-8">
      <QuickLaunch />

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard index={0} value={tools.length} label="Workspace Tools" sub="Platforms & integrations" icon={Wrench} accent="#3B82F6" />
        <StatCard index={1} value="Online" label="System Status" sub="All services operational" icon={CheckCircle} accent="#10B981" />
        <StatCard index={2} value="Amman" label="Office" sub="Jordan Operations Hub" icon={MapPin} accent="#B8192D" />
      </div>

      <ToolsGrid />
    </div>
  );
}
