"use client";

import { useRouter } from "next/navigation";
import { X, ChevronRight } from "lucide-react";
import type { CalendarEvent } from "@/lib/types";

interface DateModalProps {
  date: string;
  events: CalendarEvent[];
  onClose: () => void;
}

const TYPE_CONFIG = {
  deadline: { label: "마감일", color: "text-red-600 bg-red-50", dot: "bg-blue-500" },
  result: { label: "결과 발표", color: "text-green-700 bg-green-50", dot: "bg-green-500" },
  activity: { label: "활동 일정", color: "text-yellow-700 bg-yellow-50", dot: "bg-yellow-500" },
};

export default function DateModal({ date, events, onClose }: DateModalProps) {
  const router = useRouter();

  const d = new Date(date);
  const label = `${d.getMonth() + 1}월 ${d.getDate()}일`;

  return (
    <>
      {/* 딤 오버레이 */}
      <div
        className="fixed inset-0 bg-black/30 z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Bottom Sheet */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl shadow-2xl animate-fade-in max-h-[70vh] flex flex-col">
        {/* 핸들 */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-gray-200 rounded-full" />
        </div>

        {/* 헤더 */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <h3 className="font-bold text-gray-900 text-base">{label} 공모전</h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="닫기"
          >
            <X size={18} className="text-gray-500" />
          </button>
        </div>

        {/* 이벤트 리스트 */}
        <div className="overflow-y-auto flex-1 px-5 py-3 space-y-2">
          {events.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">
              이 날짜에 등록된 공모전이 없습니다.
            </p>
          ) : (
            events.map((e, idx) => {
              const typeConf = TYPE_CONFIG[e.type];
              return (
                <button
                  key={idx}
                  onClick={() => {
                    onClose();
                    router.push(`/contests/${e.contestId}`);
                  }}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/40 transition-all text-left"
                >
                  <div className={`w-2 h-2 rounded-full shrink-0 ${typeConf.dot}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 line-clamp-1">
                      {e.contestTitle}
                    </p>
                    <span
                      className={`inline-block text-xs px-2 py-0.5 rounded-md mt-1 font-medium ${typeConf.color}`}
                    >
                      {typeConf.label}
                    </span>
                  </div>
                  <ChevronRight size={16} className="text-gray-300 shrink-0" />
                </button>
              );
            })
          )}
        </div>

        {/* 하단 여백 (iOS 홈 인디케이터) */}
        <div className="h-5" />
      </div>
    </>
  );
}
