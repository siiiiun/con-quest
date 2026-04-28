import type { UserProfile, Contest, CalendarEvent } from "./types";

export const mockUser: UserProfile = {
  id: "u1",
  nickname: "길동",
  department: "인공지능공학과",
  tier: "silver",
  xp: 1200,
  xpToNextTier: 2000,
  rank: 512,
  totalUsers: 3840,
};

export const mockContests: Contest[] = [
  {
    id: "c1",
    title: "2024 AI 아이디어 공모전",
    organizer: "스타트업 지원 센터",
    deadline: "2024-11-20",
    tags: ["#개발", "#AI"],
    isScraped: true,
    category: "개발",
    prize: "300만원",
    targetType: "team",
  },
  {
    id: "c2",
    title: "대학생 마케팅 기획전",
    organizer: "대기업",
    deadline: "2024-11-22",
    tags: ["#기획", "#마케팅"],
    isScraped: false,
    category: "기획",
    prize: "200만원",
    targetType: "individual",
  },
  {
    id: "c3",
    title: "앱 서비스 아이디어 챌린지",
    organizer: "정보통신부",
    deadline: "2024-11-27",
    tags: ["#개발", "#앱"],
    isScraped: true,
    category: "개발",
    prize: "500만원",
    targetType: "team",
  },
  {
    id: "c4",
    title: "청년 사회혁신 공모전",
    organizer: "사회혁신재단",
    deadline: "2024-11-29",
    tags: ["#기획", "#사회"],
    isScraped: false,
    category: "기획",
    prize: "100만원",
    targetType: "both",
  },
  {
    id: "c5",
    title: "데이터 분석 경진대회",
    organizer: "데이콘",
    deadline: "2024-12-05",
    tags: ["#데이터", "#AI"],
    isScraped: true,
    category: "데이터",
    prize: "1000만원",
    targetType: "individual",
  },
  {
    id: "c6",
    title: "UX 디자인 공모전",
    organizer: "디자인진흥원",
    deadline: "2024-12-10",
    tags: ["#디자인", "#UX"],
    isScraped: false,
    category: "디자인",
    prize: "150만원",
    targetType: "team",
  },
  {
    id: "c7",
    title: "스타트업 창업 경진대회",
    organizer: "창업진흥원",
    deadline: "2024-11-18",
    tags: ["#창업", "#기획"],
    isScraped: true,
    category: "창업",
    prize: "5000만원",
    targetType: "team",
  },
];

// 캘린더용 이벤트 (전체)
export const mockAllEvents: CalendarEvent[] = mockContests.map((c) => ({
  date: c.deadline,
  contestId: c.id,
  contestTitle: c.title,
  type: "deadline",
}));

// 마이 캘린더용 (스크랩된 것만 + 결과 발표일 추가)
export const mockMyEvents: CalendarEvent[] = [
  ...mockContests
    .filter((c) => c.isScraped)
    .map((c) => ({
      date: c.deadline,
      contestId: c.id,
      contestTitle: c.title,
      type: "deadline" as const,
    })),
  {
    date: "2024-11-28",
    contestId: "c1",
    contestTitle: "2024 AI 아이디어 공모전 결과 발표",
    type: "result",
  },
  {
    date: "2024-12-15",
    contestId: "c5",
    contestTitle: "데이터 분석 경진대회 결과 발표",
    type: "result",
  },
];
