"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Star, Trophy, Clock, TrendingDown } from "lucide-react";
import PriceTable from "./PriceTable";
import PriceHistoryChart from "./PriceHistoryChart";
import type { StoreDeal, PriceHistoryEntry, GameInfo } from "@/lib/itad";

interface GameData {
  info: GameInfo | null;
  prices: StoreDeal[];
  history: PriceHistoryEntry[];
}

export default function GameDetailClient({ slug, id }: { slug: string; id: string }) {
  const [data, setData] = useState<GameData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/game?slug=${slug}&id=${encodeURIComponent(id)}`)
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, [slug, id]);

  if (loading) return <LoadingSkeleton />;
  if (!data) return <div className="text-center py-20 text-gray-500">게임 정보를 불러올 수 없습니다</div>;

  const { info, prices, history } = data;
  const title = info?.title ?? slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  // Best current deal
  const bestDeal = prices.length > 0
    ? prices.reduce((a, b) => a.salePrice < b.salePrice ? a : b)
    : null;

  // Last sale from history (most recent with discount > 0)
  const lastSale = history.find((h) => h.discount > 0);

  // All-time low
  const allTimeLow = history.length > 0
    ? history.reduce((a, b) => a.price < b.price ? a : b)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Back link */}
      <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors text-sm">
        <ArrowLeft className="w-4 h-4" />
        돌아가기
      </Link>

      {/* Hero */}
      <div className="flex flex-col lg:flex-row gap-8 mb-10">
        {info?.image && (
          <div className="shrink-0 w-full lg:w-80 xl:w-96">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-800">
              <Image
                src={info.image}
                alt={title}
                fill
                className="object-cover"
                unoptimized
                priority
              />
            </div>
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl font-bold mb-2 leading-tight">{title}</h1>

          {/* Tags */}
          {info?.tags && info.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {info.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 bg-gray-800 border border-gray-700 rounded-full text-xs text-gray-400">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Reviews */}
          {info?.reviews && (
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="font-semibold">{info.reviews.score}점</span>
              <span className="text-gray-500 text-sm">({info.reviews.count?.toLocaleString("ko-KR")}개 리뷰 · {info.reviews.source})</span>
            </div>
          )}

          {/* Description */}
          {info?.description && (
            <p className="text-gray-400 text-sm leading-relaxed line-clamp-4 mb-6">{info.description}</p>
          )}

          {/* Key stats */}
          <div className="grid grid-cols-3 gap-3">
            <StatCard
              icon={<TrendingDown className="w-5 h-5 text-emerald-400" />}
              label="현재 최저가"
              value={bestDeal ? formatPrice(bestDeal.salePrice, bestDeal.currency) : "—"}
              sub={bestDeal ? `${bestDeal.storeName} (-${bestDeal.discount}%)` : "세일 없음"}
              highlight
            />
            <StatCard
              icon={<Clock className="w-5 h-5 text-blue-400" />}
              label="마지막 세일"
              value={lastSale ? `-${lastSale.discount}%` : "—"}
              sub={lastSale ? `${formatDate(lastSale.date)} · ${lastSale.storeName}` : "기록 없음"}
            />
            <StatCard
              icon={<Trophy className="w-5 h-5 text-yellow-400" />}
              label="역대 최저가"
              value={allTimeLow ? formatPrice(allTimeLow.price, "KRW") : "—"}
              sub={allTimeLow ? `-${allTimeLow.discount}% · ${allTimeLow.storeName}` : "기록 없음"}
            />
          </div>
        </div>
      </div>

      {/* Price Table */}
      <section className="mb-10">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          🏪 스토어별 현재 가격
        </h2>
        {prices.length > 0 ? (
          <PriceTable deals={prices} />
        ) : (
          <div className="bg-gray-800 rounded-xl p-8 text-center text-gray-500">
            현재 가격 정보를 찾을 수 없습니다
          </div>
        )}
      </section>

      {/* Price History */}
      <section>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          📉 세일 히스토리
        </h2>
        {history.length > 0 ? (
          <PriceHistoryChart history={history} />
        ) : (
          <div className="bg-gray-800 rounded-xl p-8 text-center text-gray-500">
            세일 히스토리 정보가 없습니다
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div className={`rounded-xl p-4 border ${highlight
      ? "bg-emerald-500/10 border-emerald-500/30"
      : "bg-gray-800 border-gray-700"}`}>
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <span className="text-xs text-gray-400">{label}</span>
      </div>
      <div className={`text-lg font-bold ${highlight ? "text-emerald-400" : "text-white"}`}>{value}</div>
      <div className="text-xs text-gray-500 mt-0.5 truncate">{sub}</div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse">
      <div className="h-5 w-24 bg-gray-800 rounded mb-6" />
      <div className="flex gap-8 mb-10">
        <div className="w-80 aspect-video bg-gray-800 rounded-xl shrink-0" />
        <div className="flex-1 space-y-4">
          <div className="h-8 bg-gray-800 rounded w-2/3" />
          <div className="h-4 bg-gray-800 rounded w-full" />
          <div className="h-4 bg-gray-800 rounded w-4/5" />
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[0, 1, 2].map((i) => <div key={i} className="h-20 bg-gray-800 rounded-xl" />)}
          </div>
        </div>
      </div>
      <div className="h-64 bg-gray-800 rounded-xl mb-8" />
      <div className="h-48 bg-gray-800 rounded-xl" />
    </div>
  );
}

function formatPrice(amount: number, currency: string) {
  if (currency === "KRW") return `₩${amount.toLocaleString("ko-KR")}`;
  return `$${amount.toFixed(2)}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "short", day: "numeric" });
}

// Suppress unused import warning
export type { StoreDeal, PriceHistoryEntry, GameInfo };
export { ExternalLink };
