"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { TrendingDown, Flame } from "lucide-react";

interface Deal {
  id: string;
  slug: string;
  title: string;
  image?: string;
  salePrice: number;
  regularPrice: number;
  discount: number;
  currency: string;
  storeName: string;
}

function formatKRW(amount: number, currency: string) {
  if (currency === "KRW") return `₩${amount.toLocaleString("ko-KR")}`;
  return `$${amount.toFixed(2)}`;
}

export default function FeaturedDeals() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/deals")
      .then((r) => r.json())
      .then((d) => { setDeals(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section>
      <div className="flex items-center gap-2 mb-6">
        <Flame className="w-6 h-6 text-orange-400" />
        <h2 className="text-2xl font-bold">지금 세일 중</h2>
        <span className="text-sm text-gray-500 ml-1">(최신 할인 게임)</span>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-gray-800 rounded-xl overflow-hidden animate-pulse">
              <div className="aspect-video bg-gray-700" />
              <div className="p-3 space-y-2">
                <div className="h-4 bg-gray-700 rounded w-3/4" />
                <div className="h-3 bg-gray-700 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {deals.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      )}

      <div className="mt-12">
        <div className="flex items-center gap-2 mb-6">
          <TrendingDown className="w-6 h-6 text-emerald-400" />
          <h2 className="text-2xl font-bold">사이트 소개</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: "🔍", title: "가격 비교", desc: "Steam, GOG, 다이렉트게임즈, Epic Games 등 여러 스토어 가격을 한눈에 비교" },
            { icon: "📉", title: "세일 히스토리", desc: "과거 할인 기록을 확인하여 최적의 구매 타이밍을 찾아보세요" },
            { icon: "🇰🇷", title: "한국 스토어 지원", desc: "원화(KRW) 가격 기준, 한국에서 살 수 있는 스토어 정보 제공" },
          ].map((f) => (
            <div key={f.title} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DealCard({ deal }: { deal: Deal }) {
  return (
    <Link
      href={`/game/${deal.slug}?id=${deal.id}`}
      className="group bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-emerald-500/50
                 transition-all hover:shadow-lg hover:shadow-emerald-500/10 hover:-translate-y-0.5"
    >
      <div className="aspect-video relative bg-gray-700 overflow-hidden">
        {deal.image ? (
          <Image
            src={deal.image}
            alt={deal.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-4xl">🎮</div>
        )}
        <div className="absolute top-2 right-2 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-md">
          -{deal.discount}%
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-medium text-sm leading-tight line-clamp-2 mb-2 group-hover:text-emerald-400 transition-colors">
          {deal.title}
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="text-emerald-400 font-bold">
            {formatKRW(deal.salePrice, deal.currency)}
          </span>
          <span className="text-gray-500 text-xs line-through">
            {formatKRW(deal.regularPrice, deal.currency)}
          </span>
        </div>
        <div className="text-xs text-gray-500 mt-1">{deal.storeName}</div>
      </div>
    </Link>
  );
}
