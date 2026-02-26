# Sleeper Stream Scribe — Technical Specification

## High-Level Intent

Sleeper Scout is a fantasy football **Available Players Tracker** for Sleeper leagues. This repo is the **frontend only**. It will consume a separate backend (Python/data/ML) for NFL data, injury reports, advanced analytics, and recommendation engine. The frontend provides dashboard, settings, filtering, and (future) integration with backend APIs and optional agent-driven waiver execution.

## Core Requirements

- **Dashboard:** Available players list with search, position/status filters, sort (e.g. trending). Stats overview (available count, trending count, active count). Data from API (`fetchPlayers`); refresh triggers refetch. Export action still mock.
- **Settings:** League connection (league ID) validated via `validateLeague` API; filter preferences (positions, active-only, exclude IR), sort preference, email/schedule (future).
- **Data:** API client ([src/lib/api.ts](src/lib/api.ts)); contract in [docs/api-contract.md](docs/api-contract.md). When `VITE_API_BASE_URL` is set, Dashboard and Settings call backend; when unset, mock data/result used. Injury endpoint stub `fetchInjuryReport` ready for live data.
- **Future:** ML-driven recommendations surfaced in UI; optional agent-driven waiver wire order execution (browser or abstracted; TBD in backend spec).

## Current Tech Stack (Frontend)

| Layer        | Choice                |
|-------------|------------------------|
| Build       | Vite 5                 |
| Language    | TypeScript 5           |
| UI          | React 18, shadcn-ui (Radix), Tailwind CSS |
| Routing     | react-router-dom 6     |
| Data/forms  | TanStack React Query 5, react-hook-form, zod |
| Charts      | recharts               |
| Hosting     | Vercel                 |

No backend in this repo. Backend (NFL API, injury, ML, recommendation engine) lives in a **separate repo**; see PLAN.md "Backend Repo Spec."

## Development Environment Baseline

- Use Node.js from `.nvmrc` to reduce version drift across local/cloud agents.
- Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` when connecting to backend.
- Bootstrap command: `npm run setup:dev` (install dependencies, seed `.env.local` if missing, run tests).
- Daily workflow: `npm run dev` for local UI development and `npm run test` after logic changes.

## Current File Audit (Relevant)

- `src/pages/Index.tsx` — Renders Dashboard.
- `src/pages/NotFound.tsx` — 404.
- `src/components/Dashboard.tsx` — Player list, filters, sort; data from `useQuery` + `fetchPlayers`; refresh refetches; export mock.
- `src/components/Settings.tsx` — League ID, preferences; connect calls `validateLeague`.
- `src/lib/api.ts` — API client: `fetchPlayers`, `validateLeague`, `fetchInjuryReport` (stub).
- `src/test/mocks/handlers.ts` — MSW handlers for tests.
- `src/components/Layout.tsx` — Header, nav, footer ("Powered by Sleeper API").
- `src/components/ui/*` — shadcn components.
- `src/hooks/`, `src/lib/utils.ts` — Shared utilities.
- Entry: `src/main.tsx`, `index.html`.

## Testing Standards

- Every logic change (state, filters, API integration, utils) must have a corresponding test.
- Use **Vitest** for unit/component tests. Command: `npm run test`.
- Run `npm run test` after every implementation before considering a task done.
- No committing logic changes without tests; update PLAN.md when adding or completing test tasks.

## Success Criteria ("Vibe Passing")

- All new or touched logic is covered by at least one test.
- Dashboard and Settings flows work against real backend once API is available (contract tests or E2E as needed).
- README and docs reflect Vercel deployment; no Lovable branding or links.
- PLAN.md is updated when tasks are completed or when new work is added.
