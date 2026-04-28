"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import type { Contest } from "@/lib/types";
import { calcDDay, formatDDay, getDDayColor } from "@/lib/utils";

interface DDaySliderProps {
  contests: Contest[];
}

export default function DDaySlider({ contests }: DDaySliderProps) {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);

  // D-Day 기준 오름차순 정렬, 마감되지 않은 것만
  const upcoming = contests
    .map((c) => ({ ...c, dday: calcDDay(c.deadline) }))
    .filter((c) => c.dday >= 0)
    .sort((a, b) => a.dday - b.dday)
    .slice(0, 6);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "left" ? -200 : 200, behavior: "smooth" });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-red-500" />
          <h2 className="font-bold text-gray-900 text-base">마감 임박</h2>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => scroll("left")}
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="이전"
          >
            <ChevronLeft size={18} className="text-gray-400" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="다음"
          >
            <ChevronRight size={18} className="text-gray-400" />
          </button>
          <button
            onClick={() => router.push("/contests")}
            className="ml-1 text-xs text-blue-600 hover:underline"
          >
            더보기
          </button>
        </div>
      </div>

      {/* 가로 스크롤 카드 */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto px-4 pb-2 scroll-snap-x"
        style={{ scrollbarWidth: "none" }}
      >
        {upcoming.length === 0 ? (
          <p className="text-sm text-gray-400 py-4">마감 임박 공모전이 없습니다.</p>
        ) : (
          upcoming.map((c) => {
            const ddayLabel = formatDDay(c.dday);
            const ddayColor = getDDayColor(c.dday);

            return (
              <button
                key={c.id}
                onClick={() => router.push(`/contests/${c.id}`)}
                className="scroll-snap-start shrink-0 w-52 bg-white rounded-card border border-gray-100 shadow-sm p-4 text-left hover:shadow-md hover:border-blue-200 transition-all active:scale-[0.98]"
              >
                {/* D-Day 뱃지 */}
                <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-lg mb-2 ${ddayColor}`}>
                  {ddayLabel}
                </span>

                {/* 공모전명 */}
                <p className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2 mb-2">
                  {c.title}
                </p>

                {/* 주최/날짜 */}
                <p className="text-xs text-gray-400">{c.organizer}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  마감{" "}
                  {new Date(c.deadline).toLocaleDateString("ko-KR", {
                    month: "numeric",
                    day: "numeric",
                  })}
                </p>

                {/* 태그 */}
                <div className="flex flex-wrap gap-1 mt-2">
                  {c.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
