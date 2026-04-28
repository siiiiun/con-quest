"use client";

import { useRouter } from "next/navigation";
import { Bookmark, BookmarkCheck, Sparkles } from "lucide-react";
import type { Contest } from "@/lib/types";
import { calcDDay, formatDDay, getDDayColor } from "@/lib/utils";

interface RecommendSectionProps {
  contests: Contest[];
  onScrap: (id: string) => void;
}

export default function RecommendSection({ contests, onScrap }: RecommendSectionProps) {
  const router = useRouter();

  const recommended = contests.slice(0, 3);

  return (
    <div className="space-y-3 px-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-yellow-500" />
          <h2 className="font-bold text-gray-900 text-base">맞춤 추천</h2>
        </div>
        <button
          onClick={() => router.push("/contests")}
          className="text-xs text-blue-600 hover:underline"
        >
          더보기
        </button>
      </div>

      <div className="space-y-2">
        {recommended.map((c) => {
          const dday = calcDDay(c.deadline);
          const ddayLabel = formatDDay(dday);
          const ddayColor = getDDayColor(dday);

          return (
            <div
              key={c.id}
              className="bg-white rounded-card border border-gray-100 shadow-sm p-4 flex items-start gap-3 hover:shadow-md hover:border-blue-100 transition-all"
            >
              {/* 썸네일 플레이스홀더 */}
              <button
                onClick={() => router.push(`/contests/${c.id}`)}
                className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center shrink-0 hover:opacity-80 transition-opacity"
              >
                <span className="text-blue-600 font-bold text-lg">
                  {c.category.charAt(0)}
                </span>
              </button>

              <div className="flex-1 min-w-0">
                <button
                  onClick={() => router.push(`/contests/${c.id}`)}
                  className="text-left w-full"
                >
                  <p className="text-sm font-semibold text-gray-900 line-clamp-1">{c.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{c.organizer}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${ddayColor}`}>
                      {ddayLabel}
                    </span>
                    {c.prize && (
                      <span className="text-xs text-green-600 font-medium">{c.prize}</span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {c.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              </div>

              {/* 북마크 버튼 */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onScrap(c.id);
                }}
                className="p-1.5 rounded-lg hover:bg-gray-50 transition-colors shrink-0"
                aria-label={c.isScraped ? "스크랩 해제" : "스크랩"}
              >
                {c.isScraped ? (
                  <BookmarkCheck size={20} className="text-blue-500" />
                ) : (
                  <Bookmark size={20} className="text-gray-300" />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
