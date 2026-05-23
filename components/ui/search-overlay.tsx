"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ExternalLink, Code2, Wrench, ArrowRight } from "lucide-react";
import { tools, programs } from "@/lib/tools-data";
import { ToolLogo } from "@/components/ui/tool-logo";
import { cn } from "@/lib/utils";

type ResultItem =
  | { kind: "tool"; name: string; description: string; url: string; logo: string }
  | { kind: "program"; name: string; description: string; url: string; status: string };

export function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results: ResultItem[] = query.trim()
    ? [
        ...tools
          .filter(
            (t) =>
              t.name.toLowerCase().includes(query.toLowerCase()) ||
              t.description.toLowerCase().includes(query.toLowerCase())
          )
          .map((t) => ({ kind: "tool" as const, ...t })),
        ...programs
          .filter(
            (p) =>
              p.name.toLowerCase().includes(query.toLowerCase()) ||
              p.description.toLowerCase().includes(query.toLowerCase())
          )
          .map((p) => ({ kind: "program" as const, ...p })),
      ]
    : [];

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") setActive((a) => Math.min(a + 1, results.length - 1));
      if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
      if (e.key === "Enter" && results[active]) {
        const item = results[active];
        if (item.url && item.url !== "#") window.open(item.url, "_blank");
      }
    },
    [open, results, active, onClose]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  useEffect(() => { setActive(0); }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-1/2 top-[12%] z-50 w-full max-w-[560px] -translate-x-1/2 rounded-2xl border border-ao-border bg-ao-surface shadow-2xl overflow-hidden"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-ao-border px-4 py-3.5">
              <Search className="h-4 w-4 text-ao-muted flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools and programs…"
                className="flex-1 bg-transparent text-[14px] text-ao-text placeholder:text-ao-subtle outline-none"
              />
              {query && (
                <button onClick={() => setQuery("")} className="text-ao-muted hover:text-ao-text transition-colors">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <kbd className="hidden sm:flex items-center gap-0.5 rounded border border-ao-border bg-ao-card px-1.5 py-0.5 text-[10px] text-ao-subtle font-mono">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[380px] overflow-y-auto p-2">
              {query.trim() === "" && (
                <div className="py-10 text-center">
                  <Search className="mx-auto mb-3 h-8 w-8 text-ao-border" />
                  <p className="text-[13px] text-ao-muted">Search for tools or programs</p>
                  <p className="mt-1 text-[11px] text-ao-subtle">Press ↑ ↓ to navigate, Enter to open</p>
                </div>
              )}

              {query.trim() !== "" && results.length === 0 && (
                <div className="py-10 text-center">
                  <p className="text-[13px] text-ao-muted">No results for &ldquo;{query}&rdquo;</p>
                </div>
              )}

              {results.length > 0 && (
                <div className="space-y-0.5">
                  {results.map((item, i) => (
                    <a
                      key={`${item.kind}-${item.name}`}
                      href={item.url !== "#" ? item.url : undefined}
                      target={item.kind === "tool" && item.url !== "#" ? "_blank" : undefined}
                      rel="noreferrer"
                      onClick={onClose}
                      onMouseEnter={() => setActive(i)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors cursor-pointer",
                        active === i ? "bg-ao-card" : "hover:bg-ao-card/60"
                      )}
                    >
                      {/* Icon */}
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-ao-border bg-ao-surface">
                        {item.kind === "tool" ? (
                          <ToolLogo name={(item as { logo: string }).logo as import("@/components/ui/tool-logo").ToolLogoName} size={16} />
                        ) : (
                          <Code2 className="h-4 w-4 text-ao-red" />
                        )}
                      </div>

                      {/* Text */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-medium text-ao-text truncate">{item.name}</p>
                        <p className="text-[11px] text-ao-muted truncate">{item.description}</p>
                      </div>

                      {/* Badge */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-ao-subtle">
                          {item.kind === "tool" ? "TOOL" : "PROGRAM"}
                        </span>
                        {item.url !== "#" ? (
                          <ExternalLink className="h-3 w-3 text-ao-subtle" />
                        ) : (
                          <ArrowRight className="h-3 w-3 text-ao-subtle" />
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-ao-border px-4 py-2.5 bg-ao-card/40">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-[10px] text-ao-subtle">
                  <kbd className="rounded border border-ao-border bg-ao-surface px-1 py-0.5 font-mono text-[9px]">↑</kbd>
                  <kbd className="rounded border border-ao-border bg-ao-surface px-1 py-0.5 font-mono text-[9px]">↓</kbd>
                  navigate
                </span>
                <span className="flex items-center gap-1 text-[10px] text-ao-subtle">
                  <kbd className="rounded border border-ao-border bg-ao-surface px-1 py-0.5 font-mono text-[9px]">↵</kbd>
                  open
                </span>
              </div>
              <span className="text-[10px] text-ao-subtle">
                {results.length > 0 ? `${results.length} result${results.length !== 1 ? "s" : ""}` : ""}
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
