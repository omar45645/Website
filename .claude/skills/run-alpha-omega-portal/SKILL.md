---
name: run-alpha-omega-portal
description: Run, start, build, test, smoke-test, or screenshot the alpha-omega-portal Next.js internal dashboard
---

# alpha-omega-portal

Internal employee portal for Alpha Omega Construction Group (Amman office). Next.js 15 + Tailwind v3 + Framer Motion. Runs on `http://localhost:3000`.

**Driver:** `node .claude/skills/run-alpha-omega-portal/smoke.mjs` — HTTP smoke tests against the running dev server. No GUI automation needed; all pages are SSR/RSC and curl-accessible.

---

## Prerequisites

- Node.js 20+ (`node --version`)
- npm 10+
- Port 3000 free (or use `--url` to point at a different port)

No native modules, no GPU, no OS-level dependencies beyond Node.

---

## Build

```powershell
cd e:\docker-n8n\alpha-omega-portal
npm install
npx tsc --noEmit          # type-check — must exit 0
npm run build             # production build (optional, dev mode is enough)
```

TypeScript check passes with zero errors as of the last session. If you see type errors, they are new.

---

## Run (agent path — use this)

### 1. Start the dev server

```powershell
cd e:\docker-n8n\alpha-omega-portal
npm run dev
# Server listens on http://localhost:3000
# Wait for "Ready in Xms" before running the driver.
```

### 2. Run the smoke driver

```powershell
node .claude/skills/run-alpha-omega-portal/smoke.mjs
```

Expected output — all 9 checks must pass:

```
=== Alpha Omega Portal — Smoke Test ===
Base URL: http://localhost:3000

  PASS  Dashboard: title
  PASS  Dashboard: stat cards
  PASS  Dashboard: quick launch
  PASS  Tools page: heading
  PASS  Tools page: Gmail
  PASS  Tools page: Monday
  PASS  Tools page: PlanSwift
  PASS  Programs page: heading
  PASS  Programs page: empty state

Results: 9 passed, 0 failed
ALL PASS ✓
```

Custom URL:
```powershell
node .claude/skills/run-alpha-omega-portal/smoke.mjs --url http://localhost:3001
```

### 3. Open in browser (visual check)

```powershell
Start-Process "C:\Program Files\Google\Chrome\Application\chrome.exe" "http://localhost:3000"
# or Edge:
Start-Process "C:\Program Files\Microsoft\Edge\Application\msedge.exe" "http://localhost:3000"
```

---

## Routes

| Path | Description |
|------|-------------|
| `/` | Dashboard — Quick Launch bar, stat cards, tools grid, programs section |
| `/tools` | Full tools grid with search + category filters |
| `/programs` | Estimating programs (empty until you add entries to `lib/tools-data.ts`) |
| `/settings` | 404 — not yet built |

---

## Adding content

**Tools:** edit `lib/tools-data.ts` → `tools[]`. Each entry needs `name`, `description`, `url`, `logo` (ToolLogoName), `category`.

**Programs:** edit `lib/tools-data.ts` → `programs[]`. Each needs `name`, `description`, `status` (`live | in_development | coming_soon`), `url`, `icon` (`Home | Layers | Building2 | Package`).

Changes hot-reload — no restart needed.

---

## Key components

| File | Purpose |
|------|---------|
| `components/dashboard/quick-launch.tsx` | My Workspace bar — opens selected tools at once; state in localStorage key `ao-workspace-v1` |
| `components/layout/sidebar.tsx` | Dark navy sidebar; logo area is white so original brand colors show |
| `components/layout/dashboard-shell.tsx` | Shell + TopBar; Ctrl+K search overlay wired here |
| `components/ui/search-overlay.tsx` | Command-palette search across tools + programs |
| `lib/tools-data.ts` | Single source of truth for all tools and programs data |

---

## Gotchas

- **`.next` cache corruption:** Running `npm run build` while `npm run dev` is active corrupts the cache. Fix: kill all `node` processes, delete `.next/`, restart `npm run dev`.
- **Logo display:** The sidebar logo uses a white background (not `brightness-0 invert`) so the original red/dark brand colors show through. Never add the `invert` filter back.
- **Programs empty by design:** `programs: []` in `lib/tools-data.ts` is intentional. The page shows an empty state with instructions. Don't populate it with placeholder data.
- **Quick Launch localStorage:** The workspace selection is stored in `ao-workspace-v1`. Clearing localStorage resets it to the default (`["Gmail", "Monday.com", "Google Sheets"]`).
- **`ao-border-h` class:** This maps to `--ao-border-h` CSS variable. It exists in `tailwind.config.ts` and `globals.css`. Don't remove either.
- **`ao-dark` class:** Not in Tailwind config — use `ao-card` instead. `status-badge.tsx` was updated to fix this.

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| `Cannot find module './607.js'` | `.next` cache corruption — delete `.next/`, restart dev server |
| `Error: Route "/" used \`headers()\`` | A server component is using `headers()` — must be a client component or use `"use client"` |
| Port 3000 already in use | `Get-Process -Name "node" \| Stop-Process -Force` or use `$env:PORT=3001; npm run dev` |
| TypeScript errors after editing | Run `npx tsc --noEmit` to see exact errors before running dev |
| Image load 403 on logo | `next.config.ts` has `images: { unoptimized: true }` — CDN URL should load fine; check network |
