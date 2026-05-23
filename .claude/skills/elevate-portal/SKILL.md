---
name: elevate-portal
description: Research GitHub and the web for premium web design patterns, then elevate the alpha-omega-portal to a world-class level — stunning UI, authentication (email/password + Google OAuth), micro-animations, toast system, settings page, and every feature a premium web app should have. Trigger on phrases like "upgrade the portal", "make it premium", "add login", "elevate the design", "make it stunning".
user-invocable: true
---

# Elevate Alpha Omega Portal

You are a senior UI/UX engineer and full-stack developer. Your mission: transform the alpha-omega-portal into a **world-class, visually stunning internal dashboard** that impresses everyone who sees it.

**Project root:** `e:\docker-n8n\alpha-omega-portal`
**Stack:** Next.js 15 + TypeScript + Tailwind v3 + Framer Motion
**Current state:** Basic dashboard with tools grid, programs section, quick launch bar

---

## Phase 1 — Research (parallel WebSearch)

Search the web and GitHub simultaneously for the best patterns. Run ALL of these searches in parallel:

1. **`site:github.com nextjs dashboard premium UI 2024 stars:>1000`** — top dashboard repos
2. **`nextjs 15 authentication nextauth v5 google oauth email password example`** — auth implementation
3. **`glassmorphism dashboard login page nextjs tailwind 2024`** — login design
4. **`framer motion page transitions nextjs 15 app router`** — animations
5. **`sonner toast notification nextjs premium`** — toast system
6. **`linear.app vercel dashboard design system micro-interactions`** — industry best practices
7. **`shadcn ui sidebar collapsible avatar dropdown nextjs`** — component patterns
8. **`nextjs middleware protected routes nextauth session`** — route protection

Synthesize findings into a mental model of what to implement. You do NOT need to save research files — go straight to implementation.

---

## Phase 2 — Package Installation

```powershell
cd e:\docker-n8n\alpha-omega-portal
npm install next-auth@beta sonner @radix-ui/react-avatar @radix-ui/react-dropdown-menu @radix-ui/react-tooltip @radix-ui/react-separator
```

---

## Phase 3 — Authentication (NextAuth.js v5)

### 3.1 Auth config — `lib/auth.ts`

```typescript
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"

// Demo users (replace with real DB in production)
const DEMO_USERS = [
  { id: "1", email: "admin@alphaomega.com", password: "admin123", name: "Admin", role: "admin" },
  { id: "2", email: "user@alphaomega.com",  password: "user123",  name: "Staff",  role: "user"  },
]

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        const user = DEMO_USERS.find(
          u => u.email === credentials.email && u.password === credentials.password
        )
        return user ?? null
      },
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  pages: { signIn: "/login" },
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) token.role = (user as any).role
      return token
    },
    session: async ({ session, token }) => {
      if (session.user) (session.user as any).role = token.role
      return session
    },
  },
})
```

### 3.2 Route handler — `app/api/auth/[...nextauth]/route.ts`

```typescript
import { handlers } from "@/lib/auth"
export const { GET, POST } = handlers
```

### 3.3 Middleware — `middleware.ts` (project root)

```typescript
import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const isLoginPage = req.nextUrl.pathname === "/login"

  if (!isLoggedIn && !isLoginPage) {
    return NextResponse.redirect(new URL("/login", req.url))
  }
  if (isLoggedIn && isLoginPage) {
    return NextResponse.redirect(new URL("/", req.url))
  }
  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|public).*)"],
}
```

### 3.4 Session provider — wrap `app/layout.tsx` with SessionProvider

---

## Phase 4 — Login Page (`app/login/page.tsx`)

Design requirements:
- **Full-screen dark background** with animated gradient mesh (CSS @keyframes)
- **Glassmorphism card** — centered, `backdrop-filter: blur(20px)`, subtle border
- **Alpha Omega logo** at top of card with brand red accent
- **Two tabs**: "Sign In" and "Create Account" (UI only — no real registration needed)
- **Email + Password fields** — with icons, focus rings, validation states
- **"Sign in with Google" button** — white button, Google logo SVG, subtle shadow
- **"Remember me" checkbox** and "Forgot password?" link
- **Framer Motion** — card slides up + fades in on load, fields stagger in
- **Error state** — red shake animation on wrong credentials
- **Loading state** — spinner inside submit button during auth
- Must be fully responsive (mobile-first)

---

## Phase 5 — Premium UI Upgrades

### 5.1 Sidebar Enhancements (`components/layout/sidebar.tsx`)
- Add smooth collapse/expand toggle (icon-only mode when collapsed)
- User avatar + name + role at the bottom
- Active route indicator with animated left bar
- Hover tooltips when collapsed (using Radix Tooltip)
- Section labels between nav groups

### 5.2 Header/TopBar Enhancements (`components/layout/dashboard-shell.tsx`)
- User avatar dropdown (top right): Profile, Settings, Sign Out
- Notification bell with animated badge
- Breadcrumb navigation
- Live clock display
- Better search button styling

### 5.3 Page Transitions
- Wrap page content in Framer Motion `AnimatePresence`
- Slide + fade transition between routes
- Stagger children on initial load

### 5.4 Toast System (`components/providers/toast-provider.tsx`)
- Add `<Toaster />` from sonner to layout
- Configure: position bottom-right, rich colors theme matching AO brand
- Add `useToast` hook for easy use anywhere

### 5.5 Settings Page (`app/settings/page.tsx`)
- Profile section: name, email, avatar upload placeholder
- Appearance: theme toggle (already works), accent color picker
- Notifications: toggle switches
- Danger zone: sign out button
- Beautiful card layout with section dividers

### 5.6 Enhanced Dashboard Cards
- Richer stat cards with sparkline mini-charts (SVG paths)
- Animated counter (count up on mount)
- Trend indicator (up/down arrow with percentage)

### 5.7 Micro-interactions
- Tool cards: `scale(1.02)` on hover, red glow shadow
- Sidebar items: slide-right indicator on active
- Buttons: ripple effect on click
- Loading skeletons for all async content

---

## Phase 6 — Feature Checklist

Every premium web app needs:
- [x] Dark/Light mode toggle
- [ ] Authentication (email + Google)
- [ ] Route protection
- [ ] Toast notifications
- [ ] User profile dropdown
- [ ] Settings page
- [ ] Breadcrumb navigation
- [ ] Animated page transitions
- [ ] Keyboard shortcuts (Ctrl+K search already done)
- [ ] Responsive design (mobile sidebar drawer)
- [ ] Loading states / skeletons
- [ ] Empty states (illustrated)
- [ ] Error boundaries

---

## Phase 7 — Verification

```powershell
# TypeScript must pass
npx tsc --noEmit

# Smoke tests (update to include /login route)
node .claude/skills/run-alpha-omega-portal/smoke.mjs
```

Update `smoke.mjs` to add a login page check.

---

## Design Tokens to Maintain

All existing CSS variables (`--ao-bg`, `--ao-red`, `--ao-card`, etc.) must remain intact. New components use these variables — never hardcode colors.

Brand accent: `#B8192D` (light) / `#C41E35` (dark) — the AO red.
Font hierarchy: Lexend for headings, Inter for body.

---

## Critical Rules

1. **Never break existing functionality** — tools grid, programs, quick launch must still work
2. **TypeScript strict** — no `any` without comment, no `@ts-ignore`
3. **Mobile-first** — every new component must work at 375px
4. **Performance** — use `dynamic()` for heavy components, `loading.tsx` for suspense
5. **No placeholder content** — programs list stays empty, don't invent fake data
6. **Auth bypass for dev** — add `.env.local.example` with instructions for Google OAuth setup
