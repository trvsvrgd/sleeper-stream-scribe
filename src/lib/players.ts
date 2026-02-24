/**
 * Pure logic for player filtering, sorting, and settings.
 * Used by Dashboard and Settings; fully testable.
 */

export type Player = {
  id: string;
  name: string;
  position: string;
  team: string;
  status: string;
  age: number | null;
  trending: number | null;
};

export type PlayerFilters = {
  searchTerm: string;
  positionFilter: string;
  statusFilter: string;
};

export type SortOption = "trending" | "name";

/** Returns true if player matches the given filters. */
export function matchesFilters(
  player: Player,
  filters: PlayerFilters
): boolean {
  const term = filters.searchTerm.toLowerCase().trim();
  const matchesSearch =
    !term ||
    player.name.toLowerCase().includes(term) ||
    player.team.toLowerCase().includes(term);
  const matchesPosition =
    filters.positionFilter === "all" || player.position === filters.positionFilter;
  const matchesStatus =
    filters.statusFilter === "all" || player.status === filters.statusFilter;
  return matchesSearch && matchesPosition && matchesStatus;
}

/** Filters and sorts players. Does not mutate input. */
export function filterAndSortPlayers(
  players: Player[],
  filters: PlayerFilters,
  sortBy: SortOption
): Player[] {
  const filtered = players.filter((p) => matchesFilters(p, filters));
  return [...filtered].sort((a, b) => comparePlayers(a, b, sortBy));
}

function comparePlayers(a: Player, b: Player, sortBy: SortOption): number {
  if (sortBy === "name") {
    return a.name.localeCompare(b.name);
  }
  // sortBy === "trending"
  if (a.trending != null && b.trending != null) return a.trending - b.trending;
  if (a.trending != null && b.trending == null) return -1;
  if (a.trending == null && b.trending != null) return 1;
  return a.name.localeCompare(b.name);
}

/** CSS class for status badge. */
export function getStatusBadgeClass(status: string): string {
  const variants: Record<string, string> = {
    Active: "bg-player-active text-success-foreground",
    Questionable: "bg-player-questionable text-warning-foreground",
    Out: "bg-player-out text-destructive-foreground",
  };
  return variants[status] ?? "bg-muted text-muted-foreground";
}

/** Count of players with trending set. */
export function countTrending(players: Player[]): number {
  return players.filter((p) => p.trending != null).length;
}

/** Count of players with status Active. */
export function countActive(players: Player[]): number {
  return players.filter((p) => p.status === "Active").length;
}

// --- Settings helpers (pure) ---

export const ALL_POSITIONS = ["QB", "RB", "WR", "TE", "DST", "K"] as const;

/** Toggle a position in the selected list. Returns new array. */
export function togglePosition(
  currentPositions: string[],
  position: string
): string[] {
  return currentPositions.includes(position)
    ? currentPositions.filter((p) => p !== position)
    : [...currentPositions, position];
}

/** Whether league ID is valid for connect (non-empty trim). */
export function canConnectLeague(leagueId: string): boolean {
  return leagueId.trim().length > 0;
}
