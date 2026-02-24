import { describe, it, expect } from "vitest";
import {
  matchesFilters,
  filterAndSortPlayers,
  getStatusBadgeClass,
  countTrending,
  countActive,
  togglePosition,
  canConnectLeague,
  type Player,
  type PlayerFilters,
} from "./players";

const samplePlayers: Player[] = [
  { id: "1", name: "DeAndre Hopkins", position: "WR", team: "TEN", status: "Active", age: 31, trending: 1 },
  { id: "2", name: "Ezekiel Elliott", position: "RB", team: "NE", status: "Active", age: 28, trending: null },
  { id: "3", name: "Hunter Henry", position: "TE", team: "NE", status: "Active", age: 29, trending: 5 },
  { id: "4", name: "Ryan Tannehill", position: "QB", team: "FA", status: "Out", age: 35, trending: null },
  { id: "5", name: "Michael Thomas", position: "WR", team: "NO", status: "Questionable", age: 30, trending: 3 },
];

describe("matchesFilters", () => {
  const base: PlayerFilters = { searchTerm: "", positionFilter: "all", statusFilter: "all" };

  it("returns true when all filters are open", () => {
    expect(matchesFilters(samplePlayers[0], base)).toBe(true);
  });

  it("filters by search term (name)", () => {
    expect(matchesFilters(samplePlayers[0], { ...base, searchTerm: "Hopkins" })).toBe(true);
    expect(matchesFilters(samplePlayers[0], { ...base, searchTerm: "xyz" })).toBe(false);
  });

  it("filters by search term (team)", () => {
    expect(matchesFilters(samplePlayers[0], { ...base, searchTerm: "TEN" })).toBe(true);
    expect(matchesFilters(samplePlayers[0], { ...base, searchTerm: "NE" })).toBe(false);
  });

  it("filters by position", () => {
    expect(matchesFilters(samplePlayers[0], { ...base, positionFilter: "WR" })).toBe(true);
    expect(matchesFilters(samplePlayers[0], { ...base, positionFilter: "QB" })).toBe(false);
  });

  it("filters by status", () => {
    expect(matchesFilters(samplePlayers[3], { ...base, statusFilter: "Out" })).toBe(true);
    expect(matchesFilters(samplePlayers[0], { ...base, statusFilter: "Out" })).toBe(false);
  });
});

describe("filterAndSortPlayers", () => {
  const base: PlayerFilters = { searchTerm: "", positionFilter: "all", statusFilter: "all" };

  it("sorts by name when sortBy is name", () => {
    const result = filterAndSortPlayers(samplePlayers, base, "name");
    expect(result.map((p) => p.name)).toEqual([
      "DeAndre Hopkins",
      "Ezekiel Elliott",
      "Hunter Henry",
      "Michael Thomas",
      "Ryan Tannehill",
    ]);
  });

  it("sorts by trending when sortBy is trending (lower first, then by name for ties)", () => {
    const result = filterAndSortPlayers(samplePlayers, base, "trending");
    const names = result.map((p) => p.name);
    expect(names[0]).toBe("DeAndre Hopkins"); // trending 1
    expect(names[1]).toBe("Michael Thomas");  // trending 3
    expect(names[2]).toBe("Hunter Henry");   // trending 5
    expect(names.filter((n) => n === "Ezekiel Elliott" || n === "Ryan Tannehill").length).toBe(2);
  });

  it("does not mutate input array", () => {
    const copy = [...samplePlayers];
    filterAndSortPlayers(samplePlayers, base, "name");
    expect(samplePlayers).toEqual(copy);
  });

  it("applies filters before sorting", () => {
    const result = filterAndSortPlayers(samplePlayers, { ...base, positionFilter: "WR" }, "name");
    expect(result).toHaveLength(2);
    expect(result.every((p) => p.position === "WR")).toBe(true);
  });
});

describe("getStatusBadgeClass", () => {
  it("returns correct class for Active, Questionable, Out", () => {
    expect(getStatusBadgeClass("Active")).toContain("player-active");
    expect(getStatusBadgeClass("Questionable")).toContain("player-questionable");
    expect(getStatusBadgeClass("Out")).toContain("player-out");
  });

  it("returns muted for unknown status", () => {
    expect(getStatusBadgeClass("Doubtful")).toContain("muted");
  });
});

describe("countTrending", () => {
  it("counts players with trending set", () => {
    expect(countTrending(samplePlayers)).toBe(3);
  });
});

describe("countActive", () => {
  it("counts players with status Active", () => {
    expect(countActive(samplePlayers)).toBe(3);
  });
});

describe("togglePosition", () => {
  it("adds position when not present", () => {
    expect(togglePosition(["QB", "RB"], "WR")).toEqual(["QB", "RB", "WR"]);
  });

  it("removes position when present", () => {
    expect(togglePosition(["QB", "RB", "WR"], "RB")).toEqual(["QB", "WR"]);
  });

  it("does not mutate input", () => {
    const input = ["QB", "RB"];
    togglePosition(input, "WR");
    expect(input).toEqual(["QB", "RB"]);
  });
});

describe("canConnectLeague", () => {
  it("returns false for empty or whitespace", () => {
    expect(canConnectLeague("")).toBe(false);
    expect(canConnectLeague("   ")).toBe(false);
  });

  it("returns true for non-empty trimmed id", () => {
    expect(canConnectLeague("abc")).toBe(true);
    expect(canConnectLeague("  x  ")).toBe(true);
  });
});
