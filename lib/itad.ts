// IsThereAnyDeal API v2 client
const ITAD_BASE = "https://api.isthereanydeal.com";
const ITAD_KEY = process.env.ITAD_API_KEY ?? "";

// Store IDs on ITAD
export const STORES: Record<string, { id: string; name: string; flag: string }> = {
  steam: { id: "steam", name: "Steam", flag: "🎮" },
  gog: { id: "gog", name: "GOG", flag: "🌟" },
  epicgames: { id: "epicgames", name: "Epic Games", flag: "⚡" },
  directgames: { id: "directgames", name: "다이렉트게임즈", flag: "🇰🇷" },
  gamersgate: { id: "gamersgate", name: "GamersGate", flag: "🕹️" },
  fanatical: { id: "fanatical", name: "Fanatical", flag: "🔥" },
  humblestore: { id: "humblestore", name: "Humble Store", flag: "💛" },
};

export interface GameSearchResult {
  id: string;
  slug: string;
  title: string;
}

export interface StoreDeal {
  storeId: string;
  storeName: string;
  storeFlag: string;
  regularPrice: number;
  salePrice: number;
  discount: number;
  currency: string;
  url: string;
  drm?: string;
}

export interface PriceHistoryEntry {
  date: string;
  price: number;
  discount: number;
  storeId: string;
  storeName: string;
}

export interface GameInfo {
  id: string;
  slug: string;
  title: string;
  image?: string;
  description?: string;
  releaseDate?: string;
  tags?: string[];
  reviews?: {
    score?: number;
    count?: number;
    source?: string;
  };
}

export async function searchGames(query: string): Promise<GameSearchResult[]> {
  const url = `${ITAD_BASE}/games/search/v1?title=${encodeURIComponent(query)}&results=20&key=${ITAD_KEY}`;
  const res = await fetch(url, { next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`ITAD search failed: ${res.status}`);
  const data = await res.json();
  return (data ?? []).map((g: { id: string; slug: string; title: string }) => ({
    id: g.id,
    slug: g.slug,
    title: g.title,
  }));
}

export async function getGameInfo(id: string): Promise<GameInfo | null> {
  const url = `${ITAD_BASE}/games/info/v1?id=${id}&key=${ITAD_KEY}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) return null;
  const data = await res.json();
  return {
    id: data.id,
    slug: data.slug,
    title: data.title,
    image: data.assets?.banner600 ?? data.assets?.banner400,
    description: data.description,
    releaseDate: data.releaseDate,
    tags: data.tags ?? [],
    reviews: data.reviews?.[0]
      ? {
          score: data.reviews[0].score,
          count: data.reviews[0].count,
          source: data.reviews[0].source,
        }
      : undefined,
  };
}

export async function getGamePrices(id: string, country = "KR"): Promise<StoreDeal[]> {
  const url = `${ITAD_BASE}/games/prices/v2?country=${country}&key=${ITAD_KEY}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify([id]),
    next: { revalidate: 300 },
  });
  if (!res.ok) return [];
  const data = await res.json();
  const entry = data?.[0];
  if (!entry?.deals) return [];

  return entry.deals.map(
    (d: {
      shop: { id: string; name: string };
      price: { amount: number; amountInt: number; currency: string };
      regular: { amount: number; amountInt: number; currency: string };
      cut: number;
      url: string;
      drm?: { id: string; name: string }[];
    }) => {
      const storeInfo = Object.values(STORES).find(
        (s) => s.id === d.shop.id || d.shop.name.toLowerCase().includes(s.id)
      );
      return {
        storeId: d.shop.id,
        storeName: storeInfo?.name ?? d.shop.name,
        storeFlag: storeInfo?.flag ?? "🏪",
        regularPrice: d.regular.amount,
        salePrice: d.price.amount,
        discount: d.cut,
        currency: d.price.currency,
        url: d.url,
        drm: d.drm?.[0]?.name,
      };
    }
  );
}

export async function getPriceHistory(id: string, country = "KR"): Promise<PriceHistoryEntry[]> {
  const url = `${ITAD_BASE}/games/history/v2?id=${id}&country=${country}&key=${ITAD_KEY}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) return [];
  const data = await res.json();
  return (data ?? []).map(
    (h: {
      timestamp: string;
      deal: {
        price: { amount: number; currency: string };
        regular: { amount: number; currency: string };
        cut: number;
        shop: { id: string; name: string };
      };
    }) => {
      const storeInfo = Object.values(STORES).find((s) => s.id === h.deal.shop.id);
      return {
        date: h.timestamp,
        price: h.deal.price.amount,
        discount: h.deal.cut,
        storeId: h.deal.shop.id,
        storeName: storeInfo?.name ?? h.deal.shop.name,
      };
    }
  );
}

export async function getDeals(country = "KR", limit = 20) {
  const url = `${ITAD_BASE}/deals/v2?country=${country}&limit=${limit}&key=${ITAD_KEY}`;
  const res = await fetch(url, { next: { revalidate: 600 } });
  if (!res.ok) return [];
  const data = await res.json();
  return (data?.list ?? []).map(
    (d: {
      id: string;
      slug: string;
      title: string;
      assets?: { banner300?: string; banner400?: string };
      deal: {
        price: { amount: number; currency: string };
        regular: { amount: number; currency: string };
        cut: number;
        shop: { id: string; name: string };
        url: string;
      };
    }) => ({
      id: d.id,
      slug: d.slug,
      title: d.title,
      image: d.assets?.banner300 ?? d.assets?.banner400,
      salePrice: d.deal.price.amount,
      regularPrice: d.deal.regular.amount,
      discount: d.deal.cut,
      currency: d.deal.price.currency,
      storeId: d.deal.shop.id,
      storeName: d.deal.shop.name,
      url: d.deal.url,
    })
  );
}
