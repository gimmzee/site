"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, ChevronRight } from "lucide-react";

interface GameResult {
  id: string;
  slug: string;
  title: string;
}

export default function SearchResults({ query }: { query: string }) {
  const [results, setResults] = useState<GameResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(query)}`)
      .then((r) => r.json())
      .then((d) => { setResults(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [query]);

  if (loading) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Search className="w-5 h-5 text-gray-400" />
          <span className="text-gray-300">&ldquo;{query}&rdquo;</span> 검색 결과
        </h2>
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-14 bg-gray-800 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!results.length) {
    return (
      <div className="text-center py-20">
        <Search className="w-12 h-12 text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400 text-lg">
          &ldquo;{query}&rdquo;에 대한 검색 결과가 없습니다
        </p>
        <p className="text-gray-600 mt-2 text-sm">다른 검색어로 시도해보세요</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <Search className="w-5 h-5 text-gray-400" />
        <span className="text-gray-300">&ldquo;{query}&rdquo;</span>
        <span className="text-gray-500 text-base font-normal">검색 결과 {results.length}개</span>
      </h2>
      <div className="space-y-2">
        {results.map((game) => (
          <Link
            key={game.id}
            href={`/game/${game.slug}?id=${game.id}`}
            className="flex items-center justify-between bg-gray-800 hover:bg-gray-750 border border-gray-700
                       hover:border-emerald-500/50 rounded-xl px-5 py-4 transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎮</span>
              <span className="font-medium group-hover:text-emerald-400 transition-colors">{game.title}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>가격 비교 보기</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
