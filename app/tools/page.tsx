"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { tools, toolCategories, type ToolCategory } from "@/lib/tools-data";
import { ToolCard } from "@/components/dashboard/tool-card";
import { cn } from "@/lib/utils";

export default function ToolsPage() {
  const [search, setSearch]     = useState("");
  const [category, setCategory] = useState<ToolCategory | "All">("All");

  const filtered = useMemo(() =>
    tools.filter((t) => {
      const q = search.toLowerCase();
      return (
        (t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)) &&
        (category === "All" || t.category === category)
      );
    }),
  [search, category]);

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div
        className="flex items-center justify-between border-b border-ao-border pb-5 mb-6"
      >
        <div>
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-1 text-[10px] font-bold tracking-[0.24em] uppercase text-ao-red"
          >
            Workspace
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.04 }}
            className="font-heading text-[22px] font-bold text-ao-text"
          >
            All Tools
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mt-1 text-[13px] text-ao-muted"
          >
            Every platform used by the Alpha Omega Amman estimating team.
          </motion.p>
        </div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="relative"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ao-muted pointer-events-none" />
          <input
            type="text"
            placeholder="Search tools…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-52 rounded-lg border border-ao-border bg-ao-card pl-9 pr-4 text-[13px] text-ao-text placeholder:text-ao-muted outline-none focus:border-ao-red/50 transition-colors"
          />
        </motion.div>
      </div>

      {/* Category filters */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.12 }}
        className="flex flex-wrap gap-2 mb-6"
      >
        {(["All", ...toolCategories] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat as ToolCategory | "All")}
            className={cn(
              "rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide transition-all",
              category === cat
                ? "border-transparent text-white"
                : "border-ao-border bg-ao-card text-ao-muted hover:border-ao-border-h hover:text-ao-text"
            )}
            style={category === cat ? { background: "var(--brand)" } : {}}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Count */}
      <p className="mb-5 text-[12px] text-ao-muted">
        Showing <span className="font-semibold text-ao-text">{filtered.length}</span> of {tools.length} tools
      </p>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((tool, i) => <ToolCard key={tool.name} tool={tool} index={i} />)}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <Search className="h-7 w-7 text-ao-muted" />
          <p className="text-ao-muted text-[13px]">No tools match your search.</p>
          <button onClick={() => { setSearch(""); setCategory("All"); }} className="text-[12px] text-ao-red hover:underline">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
