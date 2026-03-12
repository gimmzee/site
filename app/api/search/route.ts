import { NextRequest, NextResponse } from "next/server";
import { searchGames } from "@/lib/itad";
import { MOCK_GAMES } from "@/lib/mock";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q") ?? "";
  if (!query.trim()) return NextResponse.json([]);

  if (!process.env.ITAD_API_KEY) {
    // Return filtered mock data
    const results = MOCK_GAMES.filter((g) =>
      g.title.toLowerCase().includes(query.toLowerCase())
    );
    return NextResponse.json(results);
  }

  try {
    const results = await searchGames(query);
    return NextResponse.json(results);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
