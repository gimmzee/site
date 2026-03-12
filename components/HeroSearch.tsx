"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, TrendingDown } from "lucide-react";

export default function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) router.push(`/?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <div className="text-center py-16 mb-12">
      <div className="flex items-center justify-center gap-3 mb-4">
        <TrendingDown className="w-10 h-10 text-emerald-400" />
        <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          게임딜
        </h1>
      </div>
      <p className="text-gray-400 text-lg mb-8">
        Steam · GOG · 다이렉트게임즈 · Epic Games — 한국 게임 최저가 비교
      </p>

      <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
        <div className="relative flex">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="게임 이름을 입력하세요 (예: Elden Ring, 사이버펑크)"
            className="flex-1 bg-gray-800 border border-gray-700 rounded-l-xl pl-12 pr-4 py-4 text-base
                       focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20
                       placeholder:text-gray-500"
          />
          <button
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-400 text-white px-6 py-4 rounded-r-xl font-medium
                       transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            검색
          </button>
        </div>
      </form>

      <div className="flex flex-wrap justify-center gap-2 mt-6">
        {["Elden Ring", "Cyberpunk 2077", "The Witcher 3", "Hollow Knight", "Monster Hunter"].map((title) => (
          <button
            key={title}
            onClick={() => router.push(`/?q=${encodeURIComponent(title)}`)}
            className="px-3 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-full
                       text-gray-300 transition-colors"
          >
            {title}
          </button>
        ))}
      </div>
    </div>
  );
}
