import type { TierName } from "./types";

export function calcDDay(deadlineStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadline = new Date(deadlineStr);
  deadline.setHours(0, 0, 0, 0);
  return Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function formatDDay(dday: number): string {
  if (dday === 0) return "D-Day";
  if (dday > 0) return `D-${dday}`;
  return `D+${Math.abs(dday)}`;
}

export function getDDayColor(dday: number): string {
  if (dday <= 1) return "bg-red-500 text-white";
  if (dday <= 7) return "bg-orange-400 text-white";
  if (dday <= 14) return "bg-yellow-400 text-gray-800";
  return "bg-gray-200 text-gray-600";
}

export const TIER_CONFIG: Record<
  TierName,
  { label: string; color: string; textColor: string; next: string; minXP: number; maxXP: number }
> = {
  bronze: {
    label: "브론즈",
    color: "#CD7F32",
    textColor: "#fff",
    next: "실버",
    minXP: 0,
    maxXP: 200,
  },
  silver: {
    label: "실버",
    color: "#C0C0C0",
    textColor: "#fff",
    next: "골드",
    minXP: 200,
    maxXP: 500,
  },
  gold: {
    label: "골드",
    color: "#FFD700",
    textColor: "#78350f",
    next: "플래티넘",
    minXP: 500,
    maxXP: 1000,
  },
  platinum: {
    label: "플래티넘",
    color: "#E5E4E2",
    textColor: "#374151",
    next: "최고 티어",
    minXP: 1000,
    maxXP: 2000,
  },
};

export function getTierProgress(xp: number, tier: TierName): number {
  const { minXP, maxXP } = TIER_CONFIG[tier];
  return Math.min(100, Math.round(((xp - minXP) / (maxXP - minXP)) * 100));
}
