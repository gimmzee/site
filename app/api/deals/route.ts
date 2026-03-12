import { NextResponse } from "next/server";
import { getDeals } from "@/lib/itad";
import { getMockDeals } from "@/lib/mock";

export async function GET() {
  if (!process.env.ITAD_API_KEY) {
    return NextResponse.json(getMockDeals());
  }

  try {
    const deals = await getDeals("KR", 12);
    return NextResponse.json(deals);
  } catch (e) {
    console.error(e);
    return NextResponse.json(getMockDeals());
  }
}
