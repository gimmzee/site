"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, Gamepad2, TrendingDown } from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) router.push(`/?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <nav className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-emerald-400 shrink-0">
          <TrendingDown className="w-6 h-6" />
          <span>게임딜</span>
        </Link>

        <form onSubmit={handleSearch} className="flex-1 max-w-lg">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="게임 검색..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-4 py-2 text-sm
                         focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500
                         placeholder:text-gray-500"
            />
          </div>
        </form>

        <div className="flex items-center gap-4 text-sm text-gray-400 shrink-0">
          <Link href="/" className="flex items-center gap-1 hover:text-white transition-colors">
            <Gamepad2 className="w-4 h-4" />
            <span className="hidden sm:inline">인기 세일</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
