import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Con-Quest | 공모전 통합 관리 플랫폼",
  description: "공모전 정보 통합, 게임화 시스템, 팀빌딩을 한 번에",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-[#F9FAFB] max-w-md mx-auto min-h-screen relative">
        {children}
      </body>
    </html>
  );
}
