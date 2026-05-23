"use client";

import { motion } from "framer-motion";
import { AOLogo } from "@/components/ui/ao-logo";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-16 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-ao-red opacity-[0.06] blur-[140px]" />
        <div
          className="absolute inset-0 opacity-100"
          style={{
            backgroundImage: "radial-gradient(circle, var(--ao-border) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
            opacity: 0.4,
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 py-20 lg:py-28">

          {/* ── Left ── */}
          <div className="flex-1 flex flex-col gap-7 max-w-xl">

            {/* Eyebrow chip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-ao-red/20 bg-ao-red/8 px-4 py-1.5 text-[10px] font-bold tracking-[0.28em] text-ao-red uppercase">
                <span className="h-1 w-1 rounded-full bg-ao-red" />
                Internal Operations Portal
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-heading text-5xl md:text-6xl font-bold leading-[1.06] tracking-tight text-ao-text"
            >
              Amman <br />
              <span className="text-ao-red">Operations</span> Hub
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-[15px] text-ao-muted leading-relaxed"
            >
              Centralized workspace for the Alpha&nbsp;Omega Amman estimating team.
              Every tool, program, and workflow — in one place.
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href="#tools"
                className="inline-flex items-center gap-2 rounded-xl bg-ao-red px-6 py-2.5 text-[13px] font-semibold text-white transition-all duration-200 hover:brightness-110 hover:shadow-glow"
              >
                Open Workspace <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="/programs"
                className="inline-flex items-center gap-2 rounded-xl border border-ao-border bg-ao-card px-6 py-2.5 text-[13px] font-medium text-ao-muted transition-all duration-200 hover:border-ao-border-h hover:text-ao-text"
              >
                View Programs
              </a>
            </motion.div>

          </div>

          {/* ── Right: AO Logo + Stats ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="hidden lg:flex flex-col items-center gap-8"
          >
            {/* Big Logo */}
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-ao-red opacity-10 blur-3xl scale-150" />
              <div className="relative rounded-3xl border border-ao-border bg-ao-card p-10 shadow-card">
                <AOLogo size={140} />
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 w-full">
              {[
                { v: "4",   l: "Departments" },
                { v: "10",  l: "Tools" },
                { v: "4",   l: "Programs" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border border-ao-border bg-ao-card px-4 py-3 text-center">
                  <p className="font-heading text-2xl font-bold text-ao-text">{s.v}</p>
                  <p className="text-[10px] tracking-[0.15em] text-ao-muted uppercase mt-0.5">{s.l}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom separator */}
      <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent, var(--ao-border) 20%, var(--ao-border) 80%, transparent)" }} />
    </section>
  );
}
