"use client";

import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CalendarEvent, CalendarViewMode } from "@/lib/types";
import { mockAllEvents, mockMyEvents } from "@/lib/mockData";

const DAY_LABELS = ["일", "월", "화", "수", "목", "금", "토"];

interface CalendarGridProps {
  viewMode: CalendarViewMode;
  onDateClick?: (date: string, events: CalendarEvent[]) => void;
}

interface WeekRow {
  dates: (number | null)[];
  isCritical: boolean;
}

function buildCalendarWeeks(year: number, month: number, events: CalendarEvent[]): WeekRow[] {
  // 해당 달의 첫날 요일과 총 일수
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // 날짜별 이벤트 수 맵
  const deadlineCountByDate: Record<string, number> = {};
  events.forEach((e) => {
    const d = new Date(e.date);
    if (d.getFullYear() === year && d.getMonth() === month && e.type === "deadline") {
      const key = d.getDate().toString();
      deadlineCountByDate[key] = (deadlineCountByDate[key] || 0) + 1;
    }
  });

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  // 7개씩 끊어 주차 만들기
  const weeks: WeekRow[] = [];
  for (let i = 0; i < cells.length; i += 7) {
    const week = cells.slice(i, i + 7);
    while (week.length < 7) week.push(null);

    // 해당 주차 마감 공모전 수 합산
    const totalDeadlines = week.reduce<number>((acc, day) => {
      if (day === null) return acc;
      return acc + (deadlineCountByDate[day.toString()] || 0);
    }, 0);

    weeks.push({ dates: week, isCritical: totalDeadlines >= 3 });
  }

  return weeks;
}

export default function CalendarGrid({ viewMode, onDateClick }: CalendarGridProps) {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const events = viewMode === "ALL" ? mockAllEvents : mockMyEvents;

  // 날짜별 이벤트 맵
  const eventsByDate = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    events.forEach((e) => {
      const d = new Date(e.date);
      if (d.getFullYear() === year && d.getMonth() === month) {
        const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        if (!map[key]) map[key] = [];
        map[key].push(e);
      }
    });
    return map;
  }, [events, year, month]);

  const weeks = useMemo(() => buildCalendarWeeks(year, month, events), [year, month, events]);

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  const handleDateClick = (day: number | null) => {
    if (!day) return;
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(dateStr);
    onDateClick?.(dateStr, eventsByDate[dateStr] || []);
  };

  const isToday = (day: number | null) =>
    day !== null &&
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  const getDateStr = (day: number) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const EVENT_DOT_COLOR: Record<string, string> = {
    deadline: "#3B82F6",
    result: "#10B981",
    activity: "#F59E0B",
  };

  return (
    <div className="bg-white rounded-card border border-gray-100 shadow-sm overflow-hidden">
      {/* 월 이동 헤더 */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <button
          onClick={prevMonth}
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="이전 달"
        >
          <ChevronLeft size={18} className="text-gray-500" />
        </button>
        <p className="font-bold text-gray-900 text-base">
          {year}년 {month + 1}월
        </p>
        <button
          onClick={nextMonth}
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="다음 달"
        >
          <ChevronRight size={18} className="text-gray-500" />
        </button>
      </div>

      {/* 요일 헤더 */}
      <div className="grid grid-cols-7 border-b border-gray-100">
        {DAY_LABELS.map((d, i) => (
          <div
            key={d}
            className={`py-2 text-center text-xs font-semibold ${
              i === 0 ? "text-red-400" : i === 6 ? "text-blue-400" : "text-gray-400"
            }`}
          >
            {d}
          </div>
        ))}
      </div>

      {/* 날짜 그리드 */}
      <div>
        {weeks.map((week, wi) => (
          <div
            key={wi}
            className={`grid grid-cols-7 ${
              week.isCritical
                ? "bg-red-50 border-t border-red-100 border-b border-red-100"
                : "border-b border-gray-50"
            }`}
          >
            {week.dates.map((day, di) => {
              const dateStr = day ? getDateStr(day) : "";
              const dayEvents = day ? (eventsByDate[dateStr] || []) : [];
              const today_ = isToday(day);
              const isSelected = dateStr === selectedDate;
              const isSun = di === 0;
              const isSat = di === 6;

              return (
                <button
                  key={di}
                  onClick={() => handleDateClick(day)}
                  disabled={!day}
                  className={`min-h-[52px] p-1 flex flex-col items-center pt-1.5 transition-colors ${
                    day ? "cursor-pointer hover:bg-blue-50/50" : "cursor-default"
                  } ${isSelected && !today_ ? "bg-blue-50" : ""}`}
                >
                  {day && (
                    <>
                      {/* 날짜 숫자 */}
                      <span
                        className={`w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium leading-none ${
                          today_
                            ? "bg-blue-600 text-white"
                            : isSelected
                            ? "bg-blue-100 text-blue-600"
                            : isSun
                            ? "text-red-400"
                            : isSat
                            ? "text-blue-400"
                            : "text-gray-700"
                        }`}
                      >
                        {day}
                      </span>

                      {/* 이벤트 Dot */}
                      <div className="flex gap-0.5 mt-1 flex-wrap justify-center max-w-full">
                        {dayEvents.slice(0, 3).map((e, ei) => (
                          <span
                            key={ei}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: EVENT_DOT_COLOR[e.type] }}
                          />
                        ))}
                        {dayEvents.length > 3 && (
                          <span className="text-[9px] text-gray-400 leading-none">
                            +{dayEvents.length - 3}
                          </span>
                        )}
                      </div>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Critical Week 범례 */}
      <div className="flex items-center gap-4 px-4 py-2.5 border-t border-gray-100 bg-gray-50/50">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-red-100 border border-red-200" />
          <span className="text-xs text-gray-500">마감 밀집 주</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <span className="text-xs text-gray-500">마감일</span>
        </div>
        {viewMode === "MINE" && (
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-xs text-gray-500">결과 발표</span>
          </div>
        )}
      </div>
    </div>
  );
}
