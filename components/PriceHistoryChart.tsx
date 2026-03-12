"use client";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { PriceHistoryEntry } from "@/lib/itad";

function formatKRW(v: number) {
  if (v >= 10000) return `₩${(v / 10000).toFixed(0)}만`;
  return `₩${v.toLocaleString("ko-KR")}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ko-KR", { year: "2-digit", month: "short" });
}

interface ChartPoint {
  date: string;
  price: number;
  discount: number;
  storeName: string;
  rawDate: string;
}

export default function PriceHistoryChart({ history }: { history: PriceHistoryEntry[] }) {
  // Sort ascending for chart
  const sorted = [...history].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const chartData: ChartPoint[] = sorted.map((h) => ({
    date: formatDate(h.date),
    price: h.price,
    discount: h.discount,
    storeName: h.storeName,
    rawDate: h.date,
  }));

  const minPrice = Math.min(...chartData.map((d) => d.price));
  const maxPrice = Math.max(...chartData.map((d) => d.price));

  // Sort descending for table (most recent first)
  const tableData = [...history].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      {/* Chart */}
      <div className="h-56 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="date"
              tick={{ fill: "#9ca3af", fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: "#374151" }}
            />
            <YAxis
              tickFormatter={formatKRW}
              tick={{ fill: "#9ca3af", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              width={60}
              domain={[Math.floor(minPrice * 0.9), Math.ceil(maxPrice * 1.05)]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="stepAfter"
              dataKey="price"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#priceGradient)"
              dot={{ fill: "#10b981", r: 4, strokeWidth: 0 }}
              activeDot={{ fill: "#10b981", r: 6, strokeWidth: 2, stroke: "#fff" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-gray-700">
              <th className="pb-3 font-medium">날짜</th>
              <th className="pb-3 font-medium">스토어</th>
              <th className="pb-3 font-medium text-right">할인율</th>
              <th className="pb-3 font-medium text-right">세일 가격</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((h, i) => (
              <tr key={i} className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors">
                <td className="py-3 text-gray-300">
                  {new Date(h.date).toLocaleDateString("ko-KR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </td>
                <td className="py-3 text-gray-300">{h.storeName}</td>
                <td className="py-3 text-right">
                  <span className={`font-bold ${h.discount >= 75 ? "text-red-400" : h.discount >= 50 ? "text-orange-400" : "text-emerald-400"}`}>
                    -{h.discount}%
                  </span>
                </td>
                <td className="py-3 text-right font-semibold text-emerald-400">
                  {formatKRW(h.price)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: { payload: ChartPoint }[] }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm shadow-xl">
      <div className="text-gray-400 mb-1">{new Date(d.rawDate).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" })}</div>
      <div className="font-bold text-emerald-400">₩{d.price.toLocaleString("ko-KR")}</div>
      <div className="text-gray-400">{d.storeName} · -{d.discount}%</div>
    </div>
  );
}
