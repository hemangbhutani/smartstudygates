# GATE ES 2027 — Study System + SmartStudy

A full Next.js study system for **GATE Environmental Science & Engineering (ES) 2027**, including the **SMART STUDY** app — the minimum-topic route to 60+ (selected Sec 2–9 chapters, all rote or 1–2-formula numericals, 40-day staged plan, 6-PYP evidence base).

## Stack

- **Framework**: Next.js 16 (App Router) + TypeScript 5
- **Styling**: Tailwind CSS 4 + shadcn/ui (New York) + Lucide icons
- **State**: Zustand (client), TanStack Query (server)
- **DB**: Prisma ORM (SQLite) — schema in `prisma/schema.prisma`
- **Runtime**: Bun

## Getting started

```bash
bun install
bun run db:push     # creates db/custom.db from prisma/schema.prisma
bun run dev         # http://localhost:3000
```

> Note: `db/custom.db` is generated at runtime and is not committed. `bun run db:push` regenerates it.

## The two apps

| App | Entry | What it is |
|---|---|---|
| **Main app** | `/` | Whole-syllabus study system: analytics, PYQ library, boosters, sessions, matrices |
| **SMART STUDY** | `/?app=ratta` (via the main app's **SMART STUDY** button) | The locked 60+ strategy: 26 smart chapters, 40-day calendar, 16-stage session runner, 22-test ladder, 6-paper PYP evidence hub |

## Key directories

- `src/app` — routes (single-page shell + apps)
- `src/components/views` — feature views (dashboard, plan, day tracker, analytics…)
- `src/components/views/ratta` — SMART STUDY standalone app shell + views
- `src/lib/data` — all study content: smart plan, day contents, PYP analytics, PYQ banks, transcripts
- `src/lib/data/smart-*` — the SmartStudy strategy data layer
- `prisma/schema.prisma` — database schema
- `public/transcripts` — lecture transcript cache served at runtime

## Reference data scope

- `upload/` (GATE PDF papers) is **not** part of the repository — reference material only.
- Verification screenshots, logs and scratch artifacts are excluded.
