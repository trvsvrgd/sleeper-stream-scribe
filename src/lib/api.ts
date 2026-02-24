/**
 * API client for backend (Sleeper / NFL data).
 * Base URL from env: VITE_API_BASE_URL (optional; empty = mock-only or relative).
 * Contract: see TECH_SPEC.md / PLAN.md Backend Repo Spec.
 */

import type { Player } from "./players";

const getBaseUrl = (): string => {
  const url = import.meta.env.VITE_API_BASE_URL;
  return typeof url === "string" ? url.replace(/\/$/, "") : "";
};

/** Mock players when no backend URL is set (dev without backend). */
function getMockPlayers(): Player[] {
  return [
    { id: "1", name: "DeAndre Hopkins", position: "WR", team: "TEN", status: "Active", age: 31, trending: 1 },
    { id: "2", name: "Ezekiel Elliott", position: "RB", team: "NE", status: "Active", age: 28, trending: null },
    { id: "3", name: "Hunter Henry", position: "TE", team: "NE", status: "Active", age: 29, trending: 5 },
    { id: "4", name: "Ryan Tannehill", position: "QB", team: "FA", status: "Out", age: 35, trending: null },
    { id: "5", name: "Michael Thomas", position: "WR", team: "NO", status: "Questionable", age: 30, trending: 3 },
    { id: "6", name: "Leonard Fournette", position: "RB", team: "FA", status: "Active", age: 28, trending: 8 },
    { id: "7", name: "Robbie Gould", position: "K", team: "SF", status: "Active", age: 41, trending: null },
    { id: "8", name: "Titans D/ST", position: "DST", team: "TEN", status: "Active", age: null, trending: 2 },
  ];
}

/** GET /players/available — available players for the league (league id from context or default). */
export async function fetchPlayers(leagueId?: string): Promise<Player[]> {
  const base = getBaseUrl();
  if (!base) return getMockPlayers();
  const params = leagueId ? `?league_id=${encodeURIComponent(leagueId)}` : "";
  const res = await fetch(`${base}/players/available${params}`);
  if (!res.ok) throw new ApiError(res.status, await res.text());
  const data = await res.json();
  return normalizePlayers(data);
}

/** POST /league/validate — validate league id; returns league name and metadata. */
export type LeagueValidationResult = {
  valid: boolean;
  league_id: string;
  league_name: string;
};

export async function validateLeague(leagueId: string): Promise<LeagueValidationResult> {
  const base = getBaseUrl();
  if (!base) {
    return { valid: true, league_id: leagueId.trim(), league_name: "The Championship League" };
  }
  const res = await fetch(`${base}/league/validate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ league_id: leagueId.trim() }),
  });
  if (!res.ok) throw new ApiError(res.status, await res.text());
  const data = await res.json();
  return {
    valid: data.valid === true,
    league_id: String(data.league_id ?? leagueId),
    league_name: String(data.league_name ?? ""),
  };
}

/** GET /injury — injury report (live). Stub until backend exposes. */
export type InjuryEntry = {
  player_id: string;
  status: string;
  updated_at?: string;
};

export async function fetchInjuryReport(leagueId?: string): Promise<InjuryEntry[]> {
  const base = getBaseUrl();
  if (!base) return [];
  const params = leagueId ? `?league_id=${encodeURIComponent(leagueId)}` : "";
  const res = await fetch(`${base}/injury${params}`);
  if (!res.ok) throw new ApiError(res.status, await res.text());
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export class ApiError extends Error {
  constructor(
    public status: number,
    body: string
  ) {
    super(`API error ${status}: ${body.slice(0, 200)}`);
    this.name = "ApiError";
  }
}

/** Normalize API response to Player[]. Backend may use different keys. */
function normalizePlayers(data: unknown): Player[] {
  if (!Array.isArray(data)) return [];
  return data.map((row: Record<string, unknown>) => ({
    id: String(row.id ?? row.player_id ?? ""),
    name: String(row.name ?? ""),
    position: String(row.position ?? ""),
    team: String(row.team ?? ""),
    status: String(row.status ?? "Active"),
    age: row.age != null ? Number(row.age) : null,
    trending: row.trending != null ? Number(row.trending) : null,
  }));
}
