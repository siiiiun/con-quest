"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { LayoutDashboard, CalendarDays, List, Trophy, User, ChevronLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import CalendarGrid from "@/components/calendar/CalendarGrid";
import DateModal from "@/components/calendar/DateModal";
import type { CalendarViewMode, CalendarEvent } from "@/lib/types";

export default function CalendarPage() {
  const [viewMode, setViewMode] = useState<CalendarViewMode>("ALL");
  const [modalState, setModalState] = useState<{
    open: boolean;
    date: string;
    events: CalendarEvent[];
  }>({ open: false, date: "", events: [] });

  const handleDateClick = useCallback((date: string, events: CalendarEvent[]) => {
    setModalState({ open: true, date, events });
  }, []);

  const closeModal = useCallback(() => {
    setModalState((s) => ({ ...s, open: false }));
  }, []);

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* 헤더 */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 shadow-sm">
        <Link
          href="/"
          className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
          aria-label="뒤로가기"
        >
          <ChevronLeft size={20} className="text-gray-600" />
        </Link>
        <h1 className="font-bold text-gray-900 text-base flex-1">캘린더</h1>
      </header>

      <div className="px-4 pt-5 pb-28 space-y-4">
        {/* 전체 / 마이 캘린더 토글 */}
        <div className="bg-gray-100 rounded-xl p-1 flex">
          {(["ALL", "MINE"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                viewMode === mode
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {mode === "ALL" ? "전체 캘린더" : "마이 캘린더"}
            </button>
          ))}
        </div>

        {/* 모드 설명 */}
        <p className="text-xs text-gray-400 text-center">
          {viewMode === "ALL"
            ? "전체 공모전 마감일을 보여드려요"
            : "내가 스크랩한 공모전과 결과 발표일을 보여드려요"}
        </p>

        {/* Critical Week 안내 배너 */}
        <div className="flex items-center gap-2 bg-red-50 border border-red-100 rounded-xl px-3 py-2.5">
          <div className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
          <p className="text-xs text-red-600">
            <span className="font-semibold">마감 밀집 주</span>는 빨간 배경으로 표시됩니다.
            마감 공모전이 3개 이상인 주차예요.
          </p>
        </div>

        {/* 캘린더 그리드 */}
        <CalendarGrid viewMode={viewMode} onDateClick={handleDateClick} />
      </div>

      {/* 날짜 선택 모달 */}
      {modalState.open && (
        <DateModal
          date={modalState.date}
          events={modalState.events}
          onClose={closeModal}
        />
      )}

      {/* 하단 탭바 */}
      <BottomNav />
    </div>
  );
}

/* ─── 하단 탭바 ─── */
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
