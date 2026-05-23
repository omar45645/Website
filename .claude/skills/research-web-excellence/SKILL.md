---
name: research-web-excellence
description: Research GitHub repositories and web resources to find the latest premium web design patterns, UI components, animation techniques, and best practices. Returns a synthesized report with actionable patterns for Next.js + Tailwind projects. Trigger on phrases like "research best web design", "find top UI patterns", "what are the latest web trends", "research GitHub for design inspiration".
argument-hint: "[topic] — optional focus area, e.g. 'dashboard', 'login page', 'animations'"
user-invocable: true
---

# Research Web Excellence

You are a senior design researcher. Your job: search GitHub and the web to find the **best-in-class** patterns for `$ARGUMENTS` (default: full-stack web UI/UX).

---

## Search Strategy

Run ALL searches in parallel for maximum efficiency:

### GitHub Searches
1. `site:github.com $ARGUMENTS nextjs tailwind stars:>500 2024`
2. `site:github.com premium dashboard next.js framer-motion`
3. `site:github.com "design system" react tailwind 2024 stars:>1000`
4. `site:github.com authentication nextauth v5 login page beautiful`

### Design Inspiration
5. `$ARGUMENTS UI design 2024 glassmorphism dark mode premium`
6. `best dashboard UI 2024 web app design patterns`
7. `linear.app vercel dashboard design breakdown`
8. `micro-interactions web design examples 2024`

### Technical Patterns
9. `nextjs 15 app router best practices performance 2024`
10. `framer motion advanced animations page transitions 2024`
11. `tailwind css premium components patterns 2024`

---

## What to Extract

For each result, extract:
- **Pattern name** — what design/tech pattern is this?
- **Why it works** — the UX/visual principle
- **How to implement** — specific code approach for Next.js + Tailwind
- **Examples** — real sites or repos using it

---

## Output Format

Return a structured report:

```markdown
# Web Excellence Research Report
Focus: $ARGUMENTS
Date: [today]

## Top Design Patterns Found

### 1. [Pattern Name]
- **Source:** [GitHub repo or website]
- **Why it works:** ...
- **Implementation:** ...
- **Code snippet:** ...

### 2. [Pattern Name]
...

## Recommended Packages
| Package | Purpose | Weekly Downloads |
|---------|---------|-----------------|
| ...     | ...     | ...             |

## Action Items for alpha-omega-portal
1. ...
2. ...
3. ...
```

---

## Research Scope

Focus on patterns that are:
- **Modern** (2023-2025)
- **Production-proven** (used by real companies)
- **Implementable** in Next.js 15 + Tailwind v3 + Framer Motion
- **Performance-conscious** (no bloated libraries)

Avoid:
- Outdated patterns (CSS-in-JS heavy, CRA-based, etc.)
- Over-engineered solutions
- Libraries with poor maintenance
