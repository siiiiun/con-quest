"use client";

import { useState, useCallback } from "react";
import { Menu, Bell } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TierCard from "@/components/dashboard/TierCard";
import DDaySlider from "@/components/dashboard/DDaySlider";
import RecommendSection from "@/components/dashboard/RecommendSection";
import Toast from "@/components/ui/Toast";
import { mockUser, mockContests } from "@/lib/mockData";
import type { Contest } from "@/lib/types";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [contests, setContests] = useState<Contest[]>(mockContests);
  const [toast, setToast] = useState({ visible: false, message: "" });
  const [notifCount] = useState(3);

  const showToast = useCallback((msg: string) => {
    setToast({ visible: true, message: msg });
  }, []);

  const handleScrap = useCallback(
    (id: string) => {
      setContests((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          const next = !c.isScraped;
          showToast(next ? "마이 캘린더에 추가됐어요!" : "스크랩이 해제됐어요.");
          return { ...c, isScraped: next };
        })
      );
    },
    [showToast]
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* 사이드바 */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        user={mockUser}
      />

      {/* 상단 네비게이션 바 */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between shadow-sm">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
          aria-label="메뉴 열기"
        >
          <Menu size={22} className="text-gray-700" />
        </button>

        <h1 className="font-bold text-gray-900 text-base">Con-Quest</h1>

        <button
          className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors"
          aria-label={`알림 ${notifCount}건`}
        >
          <Bell size={22} className="text-gray-700" />
          {notifCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          )}
        </button>
      </header>

      {/* 인사 영역 */}
      <div className="px-4 pt-5 pb-3">
        <p className="text-sm text-gray-500">안녕하세요,</p>
        <p className="text-xl font-bold text-gray-900 mt-0.5">
          {mockUser.nickname}님의 공모전 현황
        </p>
      </div>

      {/* 티어/XP 카드 */}
      <div className="px-4 mb-5">
        <TierCard user={mockUser} />
      </div>

      {/* D-Day 슬라이더 */}
      <div className="mb-5">
        <DDaySlider contests={contests} />
      </div>

      {/* 맞춤 추천 섹션 */}
      <div className="mb-24">
        <RecommendSection contests={contests} onScrap={handleScrap} />
      </div>

      {/* 하단 탭바 */}
      <BottomNav />

      {/* 토스트 */}
      <Toast
        message={toast.message}
        visible={toast.visible}
        onClose={() => setToast((t) => ({ ...t, visible: false }))}
      />
    </div>
  );
}

/* ─── 하단 탭바 ─── */
import Link from "next/link";
import { LayoutDashboard, CalendarDays, List, Trophy, User } from "lucide-react";
import { usePathname } from "next/navigation";

function BottomNav() {
  const pathname = usePathname();
  const tabs = [
    { href: "/", label: "홈", icon: LayoutDashboard },
    { href: "/contests", label: "공모전", icon: List },
    { href: "/calendar", label: "캘린더", icon: CalendarDays },
    { href: "/leaderboard", label: "랭킹", icon: Trophy },
    { href: "/mypage", label: "MY", icon: User },
  ];
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 flex z-30 shadow-lg">
      {tabs.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex-1 flex flex-col items-center py-2.5 gap-0.5 transition-colors ${
              active ? "text-blue-600" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
            <span className={`text-[10px] font-medium ${active ? "text-blue-600" : ""}`}>
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
