import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "게임딜 - 한국 게임 최저가 비교",
  description: "Steam, GOG, 다이렉트게임즈 등 한국 게임 스토어 가격 비교 & 세일 히스토리",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-gray-950 text-gray-100 min-h-screen antialiased" style={{ fontFamily: "'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-gray-800 mt-16 py-8 text-center text-gray-500 text-sm">
          <p>게임딜 — Steam, GOG, 다이렉트게임즈, Epic Games 등 한국 게임 가격 비교</p>
          <p className="mt-1">가격 정보는 IsThereAnyDeal을 통해 제공됩니다. 실제 가격은 각 스토어에서 확인하세요.</p>
        </footer>
      </body>
    </html>
  );
}
