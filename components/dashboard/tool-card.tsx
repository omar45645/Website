"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { ToolLogo, brandColors } from "@/components/ui/tool-logo";
import { cn } from "@/lib/utils";
import type { Tool } from "@/lib/tools-data";
import type { ToolLogoName } from "@/components/ui/tool-logo";

const categoryColor: Record<string, string> = {
  "Communication":      "#3B82F6",
  "Project Management": "#8B5CF6",
  "Estimating":         "#F97316",
  "Finance":            "#10B981",
  "Documents":          "#0EA5E9",
};

const categoryLabel: Record<string, string> = {
  "Communication":      "Comm",
  "Project Management": "PM",
  "Estimating":         "Est",
  "Finance":            "Finance",
  "Documents":          "Docs",
};

export function ToolCard({ tool, index = 0 }: { tool: Tool; index?: number }) {
  const isExternal = tool.url !== "#";
  const logoColor  = brandColors[tool.logo as ToolLogoName] ?? "#64748B";
  const catColor   = categoryColor[tool.category] ?? "#64748B";

  return (
    <motion.a
      href={isExternal ? tool.url : undefined}
      target={isExternal ? "_blank" : undefined}
      rel="noreferrer"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.42, delay: index * 0.055, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex flex-col items-center rounded-2xl border border-ao-border bg-ao-card",
        "p-5 pb-4 overflow-hidden text-center",
        "transition-all duration-250",
        isExternal
          ? "cursor-pointer hover:-translate-y-1 hover:border-transparent hover:shadow-[0_14px_40px_-10px_rgba(0,0,0,0.2)]"
          : "cursor-default opacity-75"
      )}
      style={{ boxShadow: "var(--ao-shadow-card)" }}
    >
      {/* Top brand accent line — appears on hover */}
      <div
        className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${logoColor}80, transparent)` }}
      />

      {/* Radial glow on hover */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-350"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${logoColor}10 0%, transparent 65%)`,
        }}
      />

      {/* External link indicator */}
      {isExternal && (
        <ExternalLink
          className="absolute top-3.5 right-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          size={11}
          style={{ color: "var(--ao-subtle)" }}
        />
      )}

      {/* Logo icon */}
      <div
        className="relative mb-3.5 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-250 group-hover:scale-[1.08]"
        style={{
          background: `${logoColor}12`,
          border: `1.5px solid ${logoColor}20`,
        }}
      >
        <ToolLogo name={tool.logo as ToolLogoName} size={26} />
      </div>

      {/* Name */}
      <h3 className="w-full font-heading text-[13px] font-semibold text-ao-text leading-snug mb-1 line-clamp-1">
        {tool.name}
      </h3>

      {/* Description */}
      <p className="w-full text-[11px] leading-relaxed line-clamp-2 mb-3" style={{ color: "var(--ao-muted)" }}>
        {tool.description}
      </p>

      {/* Category */}
      <div className="mt-auto">
        <span
          className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[9px] font-bold tracking-[0.15em] uppercase"
          style={{ background: `${catColor}12`, color: catColor }}
        >
          {categoryLabel[tool.category] ?? tool.category}
        </span>
      </div>
    </motion.a>
  );
}
