import { http, HttpResponse } from "msw";

const mockPlayers = [
  { id: "1", name: "Test Player", position: "WR", team: "TEN", status: "Active", age: 28, trending: 1 },
];

export const handlers = [
  http.get("*/players/available", () => {
    return HttpResponse.json(mockPlayers);
  }),
  http.post("*/league/validate", async ({ request }) => {
    const body = (await request.json()) as { league_id?: string };
    const id = body?.league_id?.trim() ?? "";
    if (!id) {
      return HttpResponse.json({ valid: false, league_id: "", league_name: "" }, { status: 400 });
    }
    return HttpResponse.json({
      valid: true,
      league_id: id,
      league_name: "Test League",
    });
  }),
  http.get("*/injury", () => {
    return HttpResponse.json([]);
  }),
];
