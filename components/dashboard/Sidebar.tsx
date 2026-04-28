"use client";

import { X, LayoutDashboard, List, CalendarDays, Trophy, Users, User, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { UserProfile } from "@/lib/types";
import { TIER_CONFIG } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
}

const NAV_ITEMS = [
  { href: "/", label: "대시보드", icon: LayoutDashboard },
  { href: "/contests", label: "공모전 목록", icon: List },
  { href: "/calendar", label: "캘린더", icon: CalendarDays },
  { href: "/leaderboard", label: "리더보드", icon: Trophy },
  { href: "/community", label: "커뮤니티", icon: Users },
  { href: "/mypage", label: "마이페이지", icon: User },
];

export default function Sidebar({ isOpen, onClose, user }: SidebarProps) {
  const pathname = usePathname();
  const tierConfig = TIER_CONFIG[user.tier];

  return (
    <>
      {/* 딤 오버레이 */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 animate-fade-in"
          onClick={onClose}
        />
      )}

      {/* 사이드바 본체 */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-250 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* 닫기 버튼 */}
        <div className="flex justify-end p-4">
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="사이드바 닫기"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* 유저 프로필 섹션 */}
        <div className="px-6 pb-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold shadow-sm"
              style={{ backgroundColor: tierConfig.color, color: tierConfig.textColor }}
            >
              {user.nickname[0]}
            </div>
            <div>
              <p className="font-bold text-gray-900 text-base">{user.nickname}</p>
              <p className="text-xs text-gray-500">{user.department}</p>
            </div>
          </div>

          {/* 티어 뱃지 */}
          <div className="mt-4 flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold"
              style={{ backgroundColor: tierConfig.color + "33", color: tierConfig.color }}
            >
              {tierConfig.label.toUpperCase()}
            </span>
            <span className="text-xs text-gray-500">전체 {user.rank}위</span>
          </div>
        </div>

        {/* 네비게이션 메뉴 */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <ul className="space-y-1">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <Icon size={18} />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 하단 로그아웃 */}
        <div className="p-4 border-t border-gray-100">
          <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors">
            <LogOut size={18} />
            로그아웃
          </button>
        </div>
      </aside>
    </>
  );
}
