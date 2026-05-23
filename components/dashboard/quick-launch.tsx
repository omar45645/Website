"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Pencil, Check, X, ExternalLink, Zap } from "lucide-react";
import { tools } from "@/lib/tools-data";
import { ToolLogo, brandColors } from "@/components/ui/tool-logo";
import type { ToolLogoName } from "@/components/ui/tool-logo";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "ao-workspace-v1";

const DEFAULT_WORKSPACE = ["Gmail", "Monday.com", "Google Sheets"];

export function QuickLaunch() {
  const [selected, setSelected] = useState<string[]>(DEFAULT_WORKSPACE);
  const [editing, setEditing] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setSelected(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
    } catch {}
  }, [selected, mounted]);

  const toggle = (name: string) =>
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );

  const launchAll = async () => {
    const toOpen = tools.filter((t) => selected.includes(t.name) && t.url !== "#");
    setLaunching(true);
    toOpen.forEach((t, i) => {
      setTimeout(() => window.open(t.url, "_blank", "noopener,noreferrer"), i * 120);
    });
    setTimeout(() => setLaunching(false), 800);
  };

  if (!mounted) return null;

  const selectedTools = tools.filter((t) => selected.includes(t.name));
  const launchableCount = selectedTools.filter((t) => t.url !== "#").length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-7 overflow-hidden rounded-2xl border border-ao-border bg-ao-card shadow-card"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-ao-border px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: "rgba(184,25,45,0.12)" }}>
            <Rocket className="h-3.5 w-3.5 text-ao-red" />
          </div>
          <span className="text-[13px] font-semibold text-ao-text">My Workspace</span>
          {!editing && selectedTools.length > 0 && (
            <span className="rounded-full bg-ao-red px-2 py-0.5 text-[10px] font-bold text-white">
              {selectedTools.length}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!editing && launchableCount > 0 && (
            <motion.button
              onClick={launchAll}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 rounded-lg bg-ao-red px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm hover:opacity-90 transition-opacity"
            >
              {launching ? (
                <Zap className="h-3 w-3 animate-pulse" />
              ) : (
                <ExternalLink className="h-3 w-3" />
              )}
              {launching ? "Opening…" : `Launch ${launchableCount > 1 ? `All ${launchableCount}` : ""}`}
            </motion.button>
          )}

          <button
            onClick={() => setEditing((e) => !e)}
            className={cn(
              "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12px] font-medium transition-all",
              editing
                ? "border-ao-red/40 bg-ao-red/10 text-ao-red"
                : "border-ao-border bg-ao-surface text-ao-muted hover:border-ao-border-h hover:text-ao-text"
            )}
          >
            {editing ? (
              <><Check className="h-3 w-3" /> Done</>
            ) : (
              <><Pencil className="h-3 w-3" /> Customize</>
            )}
          </button>
        </div>
      </div>

      {/* Body */}
      <AnimatePresence mode="wait">
        {editing ? (
          <motion.div
            key="edit"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="p-5">
              <p className="mb-4 text-[11px] text-ao-muted">
                Click to toggle tools in your workspace. &ldquo;Launch All&rdquo; opens every selected tool in a new tab.
              </p>
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-10">
                {tools.map((tool) => {
                  const isSelected = selected.includes(tool.name);
                  const color = brandColors[tool.logo as ToolLogoName];
                  return (
                    <button
                      key={tool.name}
                      onClick={() => toggle(tool.name)}
                      className={cn(
                        "group relative flex flex-col items-center gap-2 rounded-xl border p-3 transition-all duration-150",
                        isSelected
                          ? "border-ao-red/40 shadow-sm"
                          : "border-ao-border bg-ao-surface hover:border-ao-border-h"
                      )}
                      style={isSelected ? { background: `${color}0D` } : {}}
                    >
                      {/* Selected check */}
                      <AnimatePresence>
                        {isSelected && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            transition={{ duration: 0.15 }}
                            className="absolute -top-1.5 -right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-ao-red shadow"
                            style={{ width: 18, height: 18 }}
                          >
                            <Check className="h-2.5 w-2.5 text-white" />
                          </motion.span>
                        )}
                      </AnimatePresence>

                      <ToolLogo name={tool.logo as ToolLogoName} size={22} />
                      <span className="text-[9px] font-medium text-ao-muted leading-tight text-center w-full truncate">
                        {tool.name.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="px-5 py-4"
          >
            {selectedTools.length === 0 ? (
              <div className="flex items-center gap-3 py-2">
                <p className="text-[12px] text-ao-muted">
                  No tools selected.{" "}
                  <button onClick={() => setEditing(true)} className="text-ao-red hover:underline">
                    Customize your workspace
                  </button>
                </p>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                {selectedTools.map((tool, i) => {
                  const color = brandColors[tool.logo as ToolLogoName];
                  const canOpen = tool.url !== "#";
                  return (
                    <motion.a
                      key={tool.name}
                      href={canOpen ? tool.url : undefined}
                      target={canOpen ? "_blank" : undefined}
                      rel="noreferrer"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
                      whileHover={canOpen ? { y: -2 } : {}}
                      className={cn(
                        "group flex items-center gap-2 rounded-xl border border-ao-border bg-ao-surface px-3.5 py-2.5 transition-all duration-150",
                        canOpen
                          ? "cursor-pointer hover:border-ao-border-h hover:shadow-card"
                          : "cursor-default opacity-60"
                      )}
                    >
                      {/* Color dot */}
                      <span
                        className="h-1.5 w-1.5 rounded-full flex-shrink-0"
                        style={{ background: color }}
                      />
                      <ToolLogo name={tool.logo as ToolLogoName} size={15} />
                      <span className="text-[12px] font-medium text-ao-text">{tool.name}</span>
                      {canOpen && (
                        <ExternalLink className="h-3 w-3 text-ao-subtle opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </motion.a>
                  );
                })}

                {/* Add more hint */}
                <button
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-1 rounded-xl border border-dashed border-ao-border px-3 py-2.5 text-[11px] text-ao-subtle hover:border-ao-border-h hover:text-ao-muted transition-colors"
                >
                  <X className="h-3 w-3 rotate-45" />
                  Add tool
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
