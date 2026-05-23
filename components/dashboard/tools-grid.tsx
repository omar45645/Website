"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { tools } from "@/lib/tools-data";
import { ToolCard } from "./tool-card";

export function ToolsGrid() {
  return (
    <section id="tools" className="mb-8">

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex items-end justify-between"
      >
        <div>
          <p className="mb-2 text-[10px] font-semibold tracking-[0.25em] text-ao-red uppercase">
            Quick Access
          </p>
          <h2 className="font-heading text-2xl font-bold text-ao-text">
            Workspace Tools
          </h2>
          <p className="mt-1.5 text-[13px] text-ao-muted">
            All platforms and tools used by the Amman team
          </p>
        </div>
        <a
          href="/tools"
          className="flex items-center gap-1.5 text-[12px] font-medium text-ao-muted hover:text-ao-text transition-colors group"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {tools.map((tool, i) => (
          <ToolCard key={tool.name} tool={tool} index={i} />
        ))}
      </div>
    </section>
  );
}
