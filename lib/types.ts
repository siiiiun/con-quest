export type TierName = "bronze" | "silver" | "gold" | "platinum";

export interface UserProfile {
  id: string;
  nickname: string;
  department: string;
  tier: TierName;
  xp: number;
  xpToNextTier: number;
  rank: number;
  totalUsers: number;
}

export interface Contest {
  id: string;
  title: string;
  organizer: string;
  deadline: string; // ISO date string "YYYY-MM-DD"
  tags: string[];
  thumbnail?: string;
  isScraped: boolean;
  category: string;
  prize?: string;
  targetType: "individual" | "team" | "both";
}

export type CalendarViewMode = "ALL" | "MINE";

export interface CalendarEvent {
  date: string; // "YYYY-MM-DD"
  contestId: string;
  contestTitle: string;
  type: "deadline" | "result" | "activity";
}
