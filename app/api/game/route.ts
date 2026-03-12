import { NextRequest, NextResponse } from "next/server";
import { getGameInfo, getGamePrices, getPriceHistory } from "@/lib/itad";
import { getMockPrices, getMockHistory, MOCK_GAME_INFO } from "@/lib/mock";

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug") ?? "";
  const id = req.nextUrl.searchParams.get("id") ?? "";

  if (!process.env.ITAD_API_KEY) {
    const info = MOCK_GAME_INFO[slug] ?? {
      id: slug,
      slug,
      title: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    };
    const prices = getMockPrices(slug);
    const history = getMockHistory(slug);
    return NextResponse.json({ info, prices, history });
  }

  try {
    const [info, prices, history] = await Promise.all([
      getGameInfo(id),
      getGamePrices(id),
      getPriceHistory(id),
    ]);
    return NextResponse.json({ info, prices, history });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to fetch game data" }, { status: 500 });
  }
}
