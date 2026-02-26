# API Contract (Frontend ↔ Backend)

Backend (separate repo) should implement these endpoints. Frontend uses [src/lib/api.ts](../src/lib/api.ts).

| Method | Path | Description |
|--------|------|-------------|
| GET | `/players/available` | Available (unrostered) players. Optional query: `league_id`. Response: array of player objects (id, name, position, team, status, age, trending). |
| POST | `/league/validate` | Validate league ID. Body: `{ "league_id": "..." }`. Response: `{ "valid": true, "league_id": "...", "league_name": "..." }`. |
| GET | `/injury` | Injury report (live). Optional query: `league_id`. Response: array of `{ player_id, status, updated_at? }`. |

Base URL: set `VITE_API_BASE_URL` in `.env.local` (copy from `.env.example`). Empty = relative to same origin or mock.
