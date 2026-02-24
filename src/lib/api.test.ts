import { describe, it, expect } from "vitest";
import { http, HttpResponse } from "msw";
import { server } from "../test/setup";
import { fetchPlayers, validateLeague, fetchInjuryReport, ApiError } from "./api";
import type { Player } from "./players";

describe("fetchPlayers", () => {
  it("fetches from API when base URL is set (MSW)", async () => {
    const result = await fetchPlayers();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    const p = result[0] as Player;
    expect(p.name).toBe("Test Player");
    expect(p.position).toBe("WR");
  });

  it("appends league_id query when provided", async () => {
    let capturedUrl = "";
    server.use(
      http.get("*/players/available", ({ request }) => {
        capturedUrl = request.url;
        return HttpResponse.json([{ id: "1", name: "X", position: "QB", team: "A", status: "Active", age: 25, trending: null }]);
      })
    );
    await fetchPlayers("league-123");
    expect(capturedUrl).toContain("league_id=league-123");
  });

  it("throws ApiError on non-ok response", async () => {
    server.use(
      http.get("*/players/available", () => HttpResponse.json({ error: "Server error" }, { status: 500 }))
    );
    await expect(fetchPlayers()).rejects.toThrow(ApiError);
  });
});

describe("validateLeague", () => {
  it("returns valid league when API succeeds (MSW)", async () => {
    const result = await validateLeague("league-456");
    expect(result.valid).toBe(true);
    expect(result.league_id).toBe("league-456");
    expect(result.league_name).toBe("Test League");
  });

  it("throws ApiError on non-ok response", async () => {
    server.use(
      http.post("*/league/validate", () => HttpResponse.json({ error: "Invalid" }, { status: 400 }))
    );
    await expect(validateLeague("bad")).rejects.toThrow(ApiError);
  });
});

describe("fetchInjuryReport", () => {
  it("returns injury data from API (MSW)", async () => {
    server.use(
      http.get("*/injury", () => HttpResponse.json([{ player_id: "1", status: "Out", updated_at: "2024-01-01" }]))
    );
    const result = await fetchInjuryReport();
    expect(result).toHaveLength(1);
    expect(result[0].player_id).toBe("1");
    expect(result[0].status).toBe("Out");
  });
});
