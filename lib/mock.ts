// Mock data for development / demo when no API key is set
import type { StoreDeal, PriceHistoryEntry, GameInfo } from "./itad";

export const MOCK_GAMES = [
  { id: "018d937f-590b-7172-bba2-9898d4c82b8a", slug: "elden-ring", title: "ELDEN RING" },
  { id: "018d937f-590b-7172-bba2-9898d4c82b8b", slug: "cyberpunk-2077", title: "Cyberpunk 2077" },
  { id: "018d937f-590b-7172-bba2-9898d4c82b8c", slug: "baldurs-gate-3", title: "Baldur's Gate 3" },
  { id: "018d937f-590b-7172-bba2-9898d4c82b8d", slug: "the-witcher-3", title: "The Witcher 3: Wild Hunt" },
  { id: "018d937f-590b-7172-bba2-9898d4c82b8e", slug: "hogwarts-legacy", title: "Hogwarts Legacy" },
  { id: "018d937f-590b-7172-bba2-9898d4c82b8f", slug: "red-dead-redemption-2", title: "Red Dead Redemption 2" },
  { id: "018d937f-590b-7172-bba2-9898d4c82b90", slug: "gta-v", title: "Grand Theft Auto V" },
  { id: "018d937f-590b-7172-bba2-9898d4c82b91", slug: "hollow-knight", title: "Hollow Knight" },
  { id: "018d937f-590b-7172-bba2-9898d4c82b92", slug: "monster-hunter-world", title: "Monster Hunter: World" },
  { id: "018d937f-590b-7172-bba2-9898d4c82b93", slug: "resident-evil-4", title: "Resident Evil 4" },
];

export const MOCK_GAME_INFO: Record<string, GameInfo> = {
  "elden-ring": {
    id: "018d937f-590b-7172-bba2-9898d4c82b8a",
    slug: "elden-ring",
    title: "ELDEN RING",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/capsule_616x353.jpg",
    description: "FromSoftware와 George R. R. Martin이 협력하여 만든 오픈월드 액션 RPG. 엘든 링의 파편들이 흩어진 황금 나무 아래, 일그러진 자들의 대지에서 엘든 로드를 향한 여정을 시작하세요.",
    releaseDate: "2022-02-25",
    tags: ["액션 RPG", "오픈월드", "소울라이크", "판타지"],
    reviews: { score: 97, count: 743500, source: "Steam" },
  },
  "cyberpunk-2077": {
    id: "018d937f-590b-7172-bba2-9898d4c82b8b",
    slug: "cyberpunk-2077",
    title: "Cyberpunk 2077",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/capsule_616x353.jpg",
    description: "나이트 시티를 배경으로 한 오픈월드 액션 어드벤처. 당신의 몸과 영혼이 걸린 생존 게임에서 전설이 되어가는 용병 V의 이야기.",
    releaseDate: "2020-12-10",
    tags: ["오픈월드", "RPG", "사이버펑크", "액션"],
    reviews: { score: 87, count: 582000, source: "Steam" },
  },
  "baldurs-gate-3": {
    id: "018d937f-590b-7172-bba2-9898d4c82b8c",
    slug: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/capsule_616x353.jpg",
    description: "D&D 5판 규칙 기반의 대규모 RPG. 어둠의 힘이 세상을 위협하는 가운데, 당신의 선택이 세계의 운명을 결정합니다.",
    releaseDate: "2023-08-03",
    tags: ["RPG", "턴제", "D&D", "협동"],
    reviews: { score: 97, count: 392000, source: "Steam" },
  },
};

export function getMockDeals() {
  return [
    {
      id: "018d937f-590b-7172-bba2-9898d4c82b8a",
      slug: "elden-ring",
      title: "ELDEN RING",
      image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/capsule_616x353.jpg",
      salePrice: 39600,
      regularPrice: 66000,
      discount: 40,
      currency: "KRW",
      storeId: "steam",
      storeName: "Steam",
    },
    {
      id: "018d937f-590b-7172-bba2-9898d4c82b8b",
      slug: "cyberpunk-2077",
      title: "Cyberpunk 2077",
      image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/capsule_616x353.jpg",
      salePrice: 13200,
      regularPrice: 66000,
      discount: 80,
      currency: "KRW",
      storeId: "gog",
      storeName: "GOG",
    },
    {
      id: "018d937f-590b-7172-bba2-9898d4c82b8c",
      slug: "baldurs-gate-3",
      title: "Baldur's Gate 3",
      image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/capsule_616x353.jpg",
      salePrice: 44200,
      regularPrice: 65000,
      discount: 32,
      currency: "KRW",
      storeId: "steam",
      storeName: "Steam",
    },
    {
      id: "018d937f-590b-7172-bba2-9898d4c82b8d",
      slug: "the-witcher-3",
      title: "The Witcher 3: Wild Hunt",
      image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/capsule_616x353.jpg",
      salePrice: 5100,
      regularPrice: 51000,
      discount: 90,
      currency: "KRW",
      storeId: "gog",
      storeName: "GOG",
    },
    {
      id: "018d937f-590b-7172-bba2-9898d4c82b8e",
      slug: "hogwarts-legacy",
      title: "Hogwarts Legacy",
      image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/990080/capsule_616x353.jpg",
      salePrice: 33000,
      regularPrice: 66000,
      discount: 50,
      currency: "KRW",
      storeId: "steam",
      storeName: "Steam",
    },
    {
      id: "018d937f-590b-7172-bba2-9898d4c82b8f",
      slug: "red-dead-redemption-2",
      title: "Red Dead Redemption 2",
      image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/capsule_616x353.jpg",
      salePrice: 19800,
      regularPrice: 66000,
      discount: 70,
      currency: "KRW",
      storeId: "steam",
      storeName: "Steam",
    },
  ];
}

export function getMockPrices(slug: string): StoreDeal[] {
  const base: Record<string, StoreDeal[]> = {
    "elden-ring": [
      { storeId: "steam", storeName: "Steam", storeFlag: "🎮", regularPrice: 66000, salePrice: 39600, discount: 40, currency: "KRW", url: "#" },
      { storeId: "directgames", storeName: "다이렉트게임즈", storeFlag: "🇰🇷", regularPrice: 66000, salePrice: 42900, discount: 35, currency: "KRW", url: "#" },
      { storeId: "gog", storeName: "GOG", storeFlag: "🌟", regularPrice: 59900, salePrice: 59900, discount: 0, currency: "KRW", url: "#" },
    ],
    "cyberpunk-2077": [
      { storeId: "steam", storeName: "Steam", storeFlag: "🎮", regularPrice: 66000, salePrice: 16500, discount: 75, currency: "KRW", url: "#" },
      { storeId: "gog", storeName: "GOG", storeFlag: "🌟", regularPrice: 59900, salePrice: 11980, discount: 80, currency: "KRW", url: "#" },
      { storeId: "epicgames", storeName: "Epic Games", storeFlag: "⚡", regularPrice: 66000, salePrice: 19800, discount: 70, currency: "KRW", url: "#" },
      { storeId: "directgames", storeName: "다이렉트게임즈", storeFlag: "🇰🇷", regularPrice: 66000, salePrice: 13200, discount: 80, currency: "KRW", url: "#" },
    ],
    "baldurs-gate-3": [
      { storeId: "steam", storeName: "Steam", storeFlag: "🎮", regularPrice: 65000, salePrice: 44200, discount: 32, currency: "KRW", url: "#" },
      { storeId: "gog", storeName: "GOG", storeFlag: "🌟", regularPrice: 59900, salePrice: 41930, discount: 30, currency: "KRW", url: "#" },
    ],
    "the-witcher-3": [
      { storeId: "steam", storeName: "Steam", storeFlag: "🎮", regularPrice: 51000, salePrice: 5100, discount: 90, currency: "KRW", url: "#" },
      { storeId: "gog", storeName: "GOG", storeFlag: "🌟", regularPrice: 39900, salePrice: 3990, discount: 90, currency: "KRW", url: "#" },
      { storeId: "epicgames", storeName: "Epic Games", storeFlag: "⚡", regularPrice: 51000, salePrice: 7650, discount: 85, currency: "KRW", url: "#" },
      { storeId: "directgames", storeName: "다이렉트게임즈", storeFlag: "🇰🇷", regularPrice: 51000, salePrice: 5610, discount: 89, currency: "KRW", url: "#" },
    ],
    "hogwarts-legacy": [
      { storeId: "steam", storeName: "Steam", storeFlag: "🎮", regularPrice: 66000, salePrice: 33000, discount: 50, currency: "KRW", url: "#" },
      { storeId: "epicgames", storeName: "Epic Games", storeFlag: "⚡", regularPrice: 66000, salePrice: 33000, discount: 50, currency: "KRW", url: "#" },
      { storeId: "directgames", storeName: "다이렉트게임즈", storeFlag: "🇰🇷", regularPrice: 66000, salePrice: 29700, discount: 55, currency: "KRW", url: "#" },
    ],
    "red-dead-redemption-2": [
      { storeId: "steam", storeName: "Steam", storeFlag: "🎮", regularPrice: 66000, salePrice: 19800, discount: 70, currency: "KRW", url: "#" },
      { storeId: "epicgames", storeName: "Epic Games", storeFlag: "⚡", regularPrice: 66000, salePrice: 16500, discount: 75, currency: "KRW", url: "#" },
    ],
    "hollow-knight": [
      { storeId: "steam", storeName: "Steam", storeFlag: "🎮", regularPrice: 15500, salePrice: 7750, discount: 50, currency: "KRW", url: "#" },
      { storeId: "gog", storeName: "GOG", storeFlag: "🌟", regularPrice: 14900, salePrice: 7450, discount: 50, currency: "KRW", url: "#" },
      { storeId: "humblestore", storeName: "Humble Store", storeFlag: "💛", regularPrice: 15500, salePrice: 6200, discount: 60, currency: "KRW", url: "#" },
    ],
    "monster-hunter-world": [
      { storeId: "steam", storeName: "Steam", storeFlag: "🎮", regularPrice: 39900, salePrice: 9975, discount: 75, currency: "KRW", url: "#" },
    ],
    "resident-evil-4": [
      { storeId: "steam", storeName: "Steam", storeFlag: "🎮", regularPrice: 59800, salePrice: 29900, discount: 50, currency: "KRW", url: "#" },
      { storeId: "directgames", storeName: "다이렉트게임즈", storeFlag: "🇰🇷", regularPrice: 59800, salePrice: 26910, discount: 55, currency: "KRW", url: "#" },
    ],
  };
  return base[slug] ?? [
    { storeId: "steam", storeName: "Steam", storeFlag: "🎮", regularPrice: 49900, salePrice: 24950, discount: 50, currency: "KRW", url: "#" },
  ];
}

export function getMockHistory(slug: string): PriceHistoryEntry[] {
  const now = new Date("2026-03-12");
  const entries: PriceHistoryEntry[] = [];

  const historyData: Record<string, { months: number; discount: number; store: string }[]> = {
    "elden-ring": [
      { months: 1, discount: 40, store: "steam" },
      { months: 6, discount: 33, store: "steam" },
      { months: 12, discount: 25, store: "steam" },
      { months: 18, discount: 20, store: "steam" },
      { months: 24, discount: 10, store: "steam" },
    ],
    "cyberpunk-2077": [
      { months: 0.5, discount: 80, store: "gog" },
      { months: 3, discount: 75, store: "steam" },
      { months: 8, discount: 70, store: "steam" },
      { months: 14, discount: 60, store: "steam" },
      { months: 20, discount: 50, store: "steam" },
      { months: 26, discount: 35, store: "steam" },
    ],
    "the-witcher-3": [
      { months: 1, discount: 90, store: "gog" },
      { months: 6, discount: 85, store: "steam" },
      { months: 12, discount: 80, store: "gog" },
      { months: 18, discount: 75, store: "steam" },
    ],
  };

  const data = historyData[slug] ?? [
    { months: 2, discount: 50, store: "steam" },
    { months: 8, discount: 40, store: "steam" },
    { months: 14, discount: 30, store: "steam" },
  ];

  const prices: Record<string, number> = {
    "elden-ring": 66000,
    "cyberpunk-2077": 66000,
    "the-witcher-3": 51000,
    default: 49900,
  };
  const basePrice = prices[slug] ?? prices["default"];
  const storeNames: Record<string, string> = { steam: "Steam", gog: "GOG", epicgames: "Epic Games", directgames: "다이렉트게임즈" };

  for (const d of data) {
    const date = new Date(now);
    date.setMonth(date.getMonth() - d.months);
    entries.push({
      date: date.toISOString(),
      price: Math.round(basePrice * (1 - d.discount / 100)),
      discount: d.discount,
      storeId: d.store,
      storeName: storeNames[d.store] ?? d.store,
    });
  }
  return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
