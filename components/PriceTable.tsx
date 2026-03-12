"use client";
import { ExternalLink, Check } from "lucide-react";
import type { StoreDeal } from "@/lib/itad";

function formatPrice(amount: number, currency: string) {
  if (currency === "KRW") return `₩${amount.toLocaleString("ko-KR")}`;
  return `$${amount.toFixed(2)}`;
}

const STORE_COLORS: Record<string, string> = {
  steam: "from-blue-600/20 to-blue-800/10 border-blue-700/30",
  gog: "from-purple-600/20 to-purple-800/10 border-purple-700/30",
  epicgames: "from-gray-600/20 to-gray-800/10 border-gray-600/30",
  directgames: "from-red-600/20 to-red-800/10 border-red-700/30",
  humblestore: "from-yellow-600/20 to-yellow-800/10 border-yellow-700/30",
  fanatical: "from-orange-600/20 to-orange-800/10 border-orange-700/30",
};

export default function PriceTable({ deals }: { deals: StoreDeal[] }) {
  const sorted = [...deals].sort((a, b) => a.salePrice - b.salePrice);
  const cheapest = sorted[0];

  return (
    <div className="space-y-3">
      {sorted.map((deal, i) => {
        const isBest = deal.storeId === cheapest.storeId && deal.salePrice === cheapest.salePrice;
        const colors = STORE_COLORS[deal.storeId] ?? "from-gray-700/20 to-gray-800/10 border-gray-700/30";

        return (
          <div
            key={`${deal.storeId}-${i}`}
            className={`relative bg-gradient-to-r ${colors} border rounded-xl p-4
                        ${isBest ? "ring-2 ring-emerald-500/40" : ""}`}
          >
            {isBest && (
              <div className="absolute -top-2.5 left-4 bg-emerald-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Check className="w-3 h-3" />
                최저가
              </div>
            )}

            <div className="flex items-center justify-between gap-4 flex-wrap">
              {/* Store info */}
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-2xl">{deal.storeFlag}</span>
                <div>
                  <div className="font-semibold">{deal.storeName}</div>
                  {deal.drm && <div className="text-xs text-gray-500">{deal.drm}</div>}
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 flex-wrap">
                <div className="text-right">
                  <div className="flex items-baseline gap-2">
                    <span className={`text-2xl font-bold ${deal.discount > 0 ? "text-emerald-400" : "text-white"}`}>
                      {formatPrice(deal.salePrice, deal.currency)}
                    </span>
                    {deal.discount > 0 && (
                      <span className="text-gray-500 text-sm line-through">
                        {formatPrice(deal.regularPrice, deal.currency)}
                      </span>
                    )}
                  </div>
                  {deal.discount > 0 ? (
                    <span className="inline-block bg-emerald-500/20 text-emerald-400 text-sm font-bold px-2 py-0.5 rounded">
                      -{deal.discount}% 할인
                    </span>
                  ) : (
                    <span className="text-gray-500 text-sm">정가</span>
                  )}
                </div>

                {deal.url && deal.url !== "#" && (
                  <a
                    href={deal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-white
                               text-sm font-medium px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
                  >
                    구매하기
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
