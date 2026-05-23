"use client"

import { Suspense, useState } from "react"
import { signIn } from "next-auth/react"
import { useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Mail, Lock, Eye, EyeOff, Loader2, AlertCircle, ShieldCheck } from "lucide-react"

/* ─── Blueprint SVG decoration ───────────────────────────── */
function BlueprintDecor() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 480 600"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* Fine grid */}
      <defs>
        <pattern id="fine" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.028)" strokeWidth="0.5"/>
        </pattern>
        <pattern id="major" width="96" height="96" patternUnits="userSpaceOnUse">
          <path d="M 96 0 L 0 0 0 96" fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#fine)" />
      <rect width="100%" height="100%" fill="url(#major)" />

      {/* House / roof silhouette — blueprint style */}
      {/* Roof triangle */}
      <path
        d="M 240 320 L 390 430 L 90 430 Z"
        fill="none"
        stroke="rgba(184,25,45,0.12)"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      {/* Ridge line */}
      <line x1="240" y1="320" x2="240" y2="430" stroke="rgba(184,25,45,0.07)" strokeWidth="0.75" strokeDasharray="4 3"/>
      {/* Walls */}
      <rect
        x="110" y="430" width="260" height="160"
        fill="none"
        stroke="rgba(255,255,255,0.055)"
        strokeWidth="1"
      />
      {/* Door */}
      <rect x="218" y="530" width="44" height="60" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75"/>
      {/* Left window */}
      <rect x="126" y="455" width="52" height="44" fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="0.75"/>
      <line x1="152" y1="455" x2="152" y2="499" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5"/>
      <line x1="126" y1="477" x2="178" y2="477" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5"/>
      {/* Right window */}
      <rect x="302" y="455" width="52" height="44" fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="0.75"/>
      <line x1="328" y1="455" x2="328" y2="499" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5"/>
      <line x1="302" y1="477" x2="354" y2="477" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5"/>

      {/* Dimension lines */}
      <line x1="90" y1="610" x2="390" y2="610" stroke="rgba(184,25,45,0.1)" strokeWidth="0.75"/>
      <line x1="90" y1="605" x2="90" y2="615" stroke="rgba(184,25,45,0.1)" strokeWidth="0.75"/>
      <line x1="390" y1="605" x2="390" y2="615" stroke="rgba(184,25,45,0.1)" strokeWidth="0.75"/>
      <line x1="75" y1="430" x2="75" y2="590" stroke="rgba(184,25,45,0.08)" strokeWidth="0.75"/>
      <line x1="70" y1="430" x2="80" y2="430" stroke="rgba(184,25,45,0.08)" strokeWidth="0.75"/>
      <line x1="70" y1="590" x2="80" y2="590" stroke="rgba(184,25,45,0.08)" strokeWidth="0.75"/>

      {/* Subtle radial highlight */}
      <radialGradient id="glow" cx="50%" cy="45%" r="45%">
        <stop offset="0%" stopColor="#B8192D" stopOpacity="0.07"/>
        <stop offset="100%" stopColor="#B8192D" stopOpacity="0"/>
      </radialGradient>
      <rect width="100%" height="100%" fill="url(#glow)"/>
    </svg>
  )
}

/* ─── Form ───────────────────────────────────────────────── */
function LoginForm() {
  const searchParams  = useSearchParams()
  const callbackUrl   = searchParams.get("callbackUrl") ?? "/"

  const [email, setEmail]       = useState("")
  const [password, setPassword] = useState("")
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [gLoading, setGLoading] = useState(false)
  const [error, setError]       = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    const result = await signIn("credentials", { email, password, redirect: false })
    if (result?.error) {
      setError("Invalid email or password. Please check your credentials.")
      setLoading(false)
    } else {
      window.location.href = callbackUrl
    }
  }

  const handleGoogle = async () => {
    setGLoading(true)
    await signIn("google", { callbackUrl })
  }

  return (
    <div className="flex h-screen w-full overflow-hidden">

      {/* ══════════════════════════════════════
          LEFT — Brand Panel
      ══════════════════════════════════════ */}
      <div
        className="relative hidden lg:flex lg:w-[54%] flex-col overflow-hidden"
        style={{ background: "#09131F" }}
      >
        {/* Blueprint decoration — full panel */}
        <BlueprintDecor />

        {/* Left red accent stripe */}
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-[3px] z-10"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, #B8192D 15%, #B8192D 85%, transparent 100%)",
          }}
        />

        {/* ── LOGO STRIP (white bg) ────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex items-center px-10"
          style={{
            height: 92,
            background: "#ffffff",
            borderBottom: "3px solid #B8192D",
            flexShrink: 0,
          }}
        >
          <Image
            src="/ao-logo.png"
            alt="Alpha Omega Construction Group, Inc."
            width={200}
            height={70}
            className="h-[62px] w-auto object-contain"
            priority
            unoptimized
          />
        </motion.div>

        {/* ── Brand content ────────────────────────────── */}
        <div className="relative z-20 flex flex-1 flex-col justify-between px-12 py-10">

          {/* Headline */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="text-[10px] font-bold tracking-[0.28em] uppercase mb-5"
              style={{ color: "#B8192D" }}
            >
              Amman Office · Operations Portal
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-[34px] font-bold leading-[1.22] text-white mb-4"
            >
              Built for the team<br />
              <span style={{ color: "rgba(255,255,255,0.35)" }}>that builds it all.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="text-[14px] leading-[1.85] max-w-[360px]"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              Centralized access to every platform the Amman operations team relies on — from estimating to project delivery.
            </motion.p>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.4 }}
              className="mt-10 flex items-center gap-3"
            >
              <div
                className="flex items-center gap-2 rounded-lg px-3 py-2"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <ShieldCheck size={12} style={{ color: "#10B981" }} />
                <span className="text-[11px] font-medium" style={{ color: "rgba(255,255,255,0.35)" }}>
                  Secure Access
                </span>
              </div>
              <div
                className="flex items-center gap-2 rounded-lg px-3 py-2"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="text-[11px] font-medium" style={{ color: "rgba(255,255,255,0.35)" }}>
                  Amman Office
                </span>
              </div>
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.4 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span
                className="text-[10px] font-semibold tracking-[0.16em] uppercase"
                style={{ color: "rgba(255,255,255,0.2)" }}
              >
                All systems operational
              </span>
            </div>
            <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.13)" }}>
              © 2025 Alpha Omega Construction Group, Inc. · Amman, Jordan
            </p>
          </motion.div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          RIGHT — Form Panel
      ══════════════════════════════════════ */}
      <div
        className="relative flex flex-1 flex-col items-center justify-center overflow-y-auto px-8 py-12"
        style={{ background: "#04080E" }}
      >
        {/* Subtle radial glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 40% at 50% 95%, rgba(184,25,45,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 w-full max-w-[380px]">

          {/* Mobile logo */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8 flex items-center lg:hidden"
          >
            <div
              className="flex items-center justify-center rounded-2xl p-2.5"
              style={{ background: "#ffffff" }}
            >
              <Image
                src="/ao-logo.png"
                alt="Alpha Omega Construction Group"
                width={90}
                height={78}
                className="h-16 w-auto object-contain"
                unoptimized
              />
            </div>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-heading text-[30px] font-bold leading-tight text-white">
              Welcome back
            </h2>
            <p className="mt-1.5 mb-8 text-[13px]" style={{ color: "rgba(255,255,255,0.3)" }}>
              Sign in to your Alpha Omega workspace
            </p>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  key="err"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22 }}
                  className="mb-5 overflow-hidden"
                >
                  <div
                    className="flex items-center gap-2.5 rounded-xl px-4 py-3"
                    style={{
                      background: "rgba(184,25,45,0.1)",
                      border: "1px solid rgba(184,25,45,0.22)",
                    }}
                  >
                    <AlertCircle size={13} className="flex-shrink-0" style={{ color: "#F87171" }} />
                    <p className="text-[12px]" style={{ color: "#F87171" }}>{error}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial="hidden"
              animate="visible"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
              className="space-y-4"
            >

              {/* Email */}
              <motion.div
                variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              >
                <label htmlFor="login-email" className="mb-2 block text-[10px] font-bold tracking-[0.15em] uppercase" style={{ color: "rgba(255,255,255,0.28)" }}>
                  Email address
                </label>
                <div className="relative">
                  <Mail size={13} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "rgba(255,255,255,0.2)" }} />
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@alphaomega.com"
                    required
                    autoComplete="email"
                    className="w-full rounded-xl py-3.5 pl-11 pr-4 text-[13px] outline-none transition-all duration-200"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.88)" }}
                    onFocus={(e) => { e.currentTarget.style.border = "1px solid rgba(184,25,45,0.55)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(184,25,45,0.09)"; e.currentTarget.style.background = "rgba(255,255,255,0.06)" }}
                    onBlur={(e) => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.background = "rgba(255,255,255,0.04)" }}
                  />
                </div>
              </motion.div>

              {/* Password */}
              <motion.div
                variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              >
                <label htmlFor="login-password" className="mb-2 block text-[10px] font-bold tracking-[0.15em] uppercase" style={{ color: "rgba(255,255,255,0.28)" }}>
                  Password
                </label>
                <div className="relative">
                  <Lock size={13} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "rgba(255,255,255,0.2)" }} />
                  <input
                    id="login-password"
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    autoComplete="current-password"
                    className="w-full rounded-xl py-3.5 pl-11 pr-11 text-[13px] outline-none transition-all duration-200"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.88)" }}
                    onFocus={(e) => { e.currentTarget.style.border = "1px solid rgba(184,25,45,0.55)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(184,25,45,0.09)"; e.currentTarget.style.background = "rgba(255,255,255,0.06)" }}
                    onBlur={(e) => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.background = "rgba(255,255,255,0.04)" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer transition-colors"
                    style={{ color: "rgba(255,255,255,0.22)" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.22)")}
                  >
                    {showPass ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                </div>
              </motion.div>

              {/* Submit */}
              <motion.div
                variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                className="pt-1"
              >
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full overflow-hidden rounded-xl py-3.5 text-[13px] font-semibold text-white transition-all duration-200 cursor-pointer disabled:opacity-60"
                  style={{ background: "linear-gradient(135deg, #B8192D 0%, #7D1020 100%)", boxShadow: "0 4px 20px -4px rgba(184,25,45,0.45)" }}
                  onMouseEnter={(e) => { if (!loading) { ;(e.currentTarget as HTMLElement).style.boxShadow = "0 8px 30px -6px rgba(184,25,45,0.6)"; ;(e.currentTarget as HTMLElement).style.transform = "translateY(-1px)" } }}
                  onMouseLeave={(e) => { ;(e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px -4px rgba(184,25,45,0.45)"; ;(e.currentTarget as HTMLElement).style.transform = "translateY(0)" }}
                >
                  <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.12) 50%, transparent 65%)" }} />
                  <span className="relative flex items-center justify-center gap-2">
                    {loading && <Loader2 size={13} className="animate-spin" />}
                    {loading ? "Signing in…" : "Sign In"}
                  </span>
                </button>
              </motion.div>
            </motion.form>

            {/* Divider */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="my-6 flex items-center gap-3"
            >
              <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.07)" }} />
              <span className="text-[10px] font-medium" style={{ color: "rgba(255,255,255,0.2)" }}>or continue with</span>
              <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.07)" }} />
            </motion.div>

            {/* Google */}
            <motion.button
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62 }}
              type="button"
              onClick={handleGoogle}
              disabled={gLoading}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl py-3 text-[13px] font-medium transition-all duration-200 cursor-pointer disabled:opacity-60"
              style={{ background: "rgba(255,255,255,0.92)", color: "#111", boxShadow: "0 2px 10px rgba(0,0,0,0.35)" }}
              onMouseEnter={(e) => { if (!gLoading) { ;(e.currentTarget as HTMLElement).style.background = "#ffffff"; ;(e.currentTarget as HTMLElement).style.boxShadow = "0 4px 18px rgba(0,0,0,0.4)"; ;(e.currentTarget as HTMLElement).style.transform = "translateY(-1px)" } }}
              onMouseLeave={(e) => { ;(e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.92)"; ;(e.currentTarget as HTMLElement).style.boxShadow = "0 2px 10px rgba(0,0,0,0.35)"; ;(e.currentTarget as HTMLElement).style.transform = "translateY(0)" }}
            >
              {gLoading ? (
                <Loader2 size={15} className="animate-spin text-gray-500" />
              ) : (
                <svg width="15" height="15" viewBox="0 0 48 48" aria-hidden>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                </svg>
              )}
              {gLoading ? "Redirecting…" : "Continue with Google"}
            </motion.button>

            {/* Demo credentials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.78 }}
              className="mt-8 rounded-xl px-4 py-3.5"
              style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.05)" }}
            >
              <p className="mb-2 text-[9px] font-bold tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.18)" }}>
                Demo Access
              </p>
              <p className="font-mono text-[11px]" style={{ color: "rgba(255,255,255,0.28)" }}>admin@alphaomega.com</p>
              <p className="font-mono text-[11px]" style={{ color: "rgba(255,255,255,0.28)" }}>admin123</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center" style={{ background: "#04080E" }}>
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-white/10 border-t-white/30" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  )
}
