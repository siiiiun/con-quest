"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";
import type { UserProfile } from "@/lib/types";
import { TIER_CONFIG, getTierProgress } from "@/lib/utils";

interface TierCardProps {
  user: UserProfile;
}

export default function TierCard({ user }: TierCardProps) {
  const router = useRouter();
  const [showTooltip, setShowTooltip] = useState(false);
  const tierConfig = TIER_CONFIG[user.tier];
  const progress = getTierProgress(user.xp, user.tier);
  const remaining = tierConfig.maxXP - user.xp;

  return (
    <button
      onClick={() => router.push("/gamification")}
      className="w-full bg-white rounded-card border border-gray-100 shadow-sm p-4 text-left hover:shadow-md transition-shadow active:scale-[0.99]"
      aria-label="게임화 페이지로 이동"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* 티어 아이콘 */}
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm shadow-sm"
            style={{ backgroundColor: tierConfig.color, color: tierConfig.textColor }}
          >
            {tierConfig.label.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="text-xs text-gray-500 leading-none mb-0.5">현재 등급</p>
            <p className="font-bold text-gray-900 text-base leading-none">
              {tierConfig.label}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-right">
          <div>
            <p className="text-xs text-gray-400">전체 순위</p>
            <p className="font-bold text-blue-600 text-sm">{user.rank.toLocaleString()}위</p>
          </div>
          <ChevronRight size={16} className="text-gray-400" />
        </div>
      </div>

      {/* XP 프로그레스 바 */}
      <div
        className="relative"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onTouchStart={() => setShowTooltip(true)}
        onTouchEnd={() => setShowTooltip(false)}
      >
        <div className="flex justify-between text-xs text-gray-400 mb-1.5">
          <span>{user.xp.toLocaleString()} XP</span>
          <span>{tierConfig.maxXP.toLocaleString()} XP</span>
        </div>

        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${tierConfig.color}, ${tierConfig.color}cc)`,
            }}
          />
        </div>

        <div className="flex justify-between mt-1.5">
          <span className="text-xs text-gray-500">
            다음 티어까지{" "}
            <span className="font-semibold text-gray-700">{remaining.toLocaleString()} XP</span>
          </span>
          <span className="text-xs font-medium" style={{ color: tierConfig.color }}>
            {progress}%
          </span>
        </div>

        {/* 툴팁 */}
        {showTooltip && (
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap z-10 shadow-lg animate-fade-in">
            <div className="text-center">
              <span className="font-bold">{user.xp} XP</span> 보유 중
            </div>
            <div className="text-gray-300">
              {tierConfig.next}까지 {remaining} XP 남았어요
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
          </div>
        )}
      </div>
    </button>
  );
}
