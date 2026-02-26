# Sleeper Stream Scribe — Living Roadmap

## Completed

| Task | Verification |
|------|--------------|
| Create `.cursorrules` (constitution, testing mandate, tech context) | Confirm file exists and principles are stated. |
| Create `TECH_SPEC.md` (vision, requirements, testing standards) | Confirm file exists and matches current stack + intent. |
| Create `PLAN.md` (this file) | Confirm Completed/Pending and Backend Repo Spec exist. |
| Replace README with Vercel-focused content; remove Lovable | README has no Lovable links; deploy section says Vercel. |
| Remove Lovable refs from `index.html`, `vite.config.ts`, `package.json` | No lovable URLs or lovable-tagger; build and dev run. |
| Add Vitest and test script (`npm run test`); add `src/test/setup.ts`, `src/lib/utils.test.ts` | `npm run test -- --run` passes (2 tests). |
| Phase 1: Extract player logic to `src/lib/players.ts`; add `src/lib/players.test.ts`; refactor Dashboard/Settings to use it | 20 tests pass; Dashboard/Settings use `filterAndSortPlayers`, `getStatusBadgeClass`, `countTrending`, `countActive`, `togglePosition`, `canConnectLeague`. |
| Phase 2: API client ([src/lib/api.ts](src/lib/api.ts)), [docs/api-contract.md](docs/api-contract.md), MSW handlers ([src/test/mocks/handlers.ts](src/test/mocks/handlers.ts)); Dashboard uses `useQuery` + `fetchPlayers`, refresh triggers refetch; Settings uses `validateLeague`; injury endpoint stub `fetchInjuryReport`; API tests with MSW | 26 tests pass; Dashboard loads/refetches via API; Settings connect calls backend; injury stub in place. |
| Dev environment setup baseline (`.nvmrc`, `.env.example`, `scripts/setup-dev.sh`, `npm run setup:dev`, README updates) | `npm run setup:dev` installs deps, seeds `.env.local` from template, and runs tests. |

---

## Pending

### Phase 1 — Frontend foundation and testing

| Task | Verification |
|------|--------------|
| ~~Add Vitest and test script (`npm run test`)~~ *(done)* | ~~`npm run test` runs and exits 0.~~ |
| ~~Add tests for Dashboard filter/sort logic (extract pure functions if needed)~~ *(done)* | ~~Tests pass; logic covered.~~ |
| ~~Add tests for Settings toggle/connect/save behavior (or extracted logic)~~ *(done)* | ~~Tests pass; behavior covered.~~ |
| ~~Refactor Dashboard/Settings: extract filter/sort and any API hooks for testability~~ *(done)* | ~~No regressions; existing UI behavior unchanged.~~ |

### Phase 2 — Backend API integration (frontend)

| Task | Verification |
|------|--------------|
| ~~Define API client module (base URL from env, fetch/axios) for backend~~ *(done)* | ~~Client used in next tasks.~~ |
| ~~Replace mock player data in Dashboard with API call (players/available or equivalent)~~ *(done)* | ~~Dashboard shows backend data; refresh triggers refetch.~~ |
| ~~Replace mock league connect in Settings with real validation API call~~ *(done)* | ~~Connect only succeeds when backend validates league.~~ |
| ~~Wire injury/live endpoint when backend exposes it (e.g. injury reports)~~ *(done)* | ~~`fetchInjuryReport` stub in api.ts; injury/status ready when backend exposes.~~ |
| ~~Add tests for API client and key integration paths (e.g. mock server or MSW)~~ *(done)* | ~~`npm run test` includes API tests with MSW (26 tests).~~ |

### Phase 3 — Recommendations and UX

| Task | Verification |
|------|--------------|
| Surface recommendation engine output in Dashboard (endpoint TBD from backend) | UI shows recommendations; TECH_SPEC/PLAN updated. |
| Align filters/settings with backend (positions, active-only, exclude IR) | Settings persist and API params match. |

### Future (backlog)

| Task | Verification |
|------|--------------|
| Agent-driven waiver wire order execution (browser vs abstracted TBD) | Document decision; implement in backend repo first; frontend may only trigger or display status. |

---

## Backend Repo Spec (separate repo)

Use this when creating or planning the **Python/data/ML backend** in a new repo. This frontend will consume its APIs.

### Purpose

- Ingest and serve **NFL/Sleeper data** (refresh at will; default daily).
- **Live connection** for **injury reports**.
- **Advanced analytics** on NFL data to support decision points.
- **ML workflows** feeding a **recommendation engine** (e.g. waiver/add suggestions).
- (Future) Support for **agent-driven waiver wire order execution** (browser or abstracted; TBD).

### Tech and architecture

- **Language:** Python (modular, testable).
- **Data:** SQL-heavy; Medallion architecture (bronze/silver/gold or equivalent); Unity Catalog–compliant where applicable; AWS/Databricks-ready.
- **APIs:** Expose REST (or equivalent) for: league validation, available players, injury/live data, recommendations. Contract should match frontend client (see Phase 2 above).
- **Testing:** Every logic change has a test. Default command: `pytest` (or equivalent).

### Success criteria

- League validation, player list, and injury data endpoints are stable and documented.
- Recommendation endpoint(s) consumable by frontend.
- Tests and deployment (e.g. CI) in place; TECH_SPEC/PLAN (or equivalent) in backend repo.

### Handoff

- Clone or create the new repo; open in Cursor; create a new thread and paste this Backend Repo Spec (and any API contract from this repo’s Phase 2) to implement.
