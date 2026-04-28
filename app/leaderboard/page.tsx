import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] p-4">
      <header className="flex items-center gap-3 mb-6">
        <Link href="/" className="p-2 rounded-xl hover:bg-gray-100">
          <ChevronLeft size={20} className="text-gray-600" />
        </Link>
        <h1 className="font-bold text-gray-900 text-base">리더보드</h1>
      </header>
      <p className="text-gray-500 text-sm">리더보드 페이지 (준비 중)</p>
    </div>
  );
}
