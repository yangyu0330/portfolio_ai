import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 text-center">
      <div className="space-y-6 max-w-3xl animate-fade-in-up">
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium dark:bg-blue-900 dark:text-blue-200">👋 안녕하세요, 신입 개발자 양유상입니다</span>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">Creating Future with <br /><span className="text-blue-600 dark:text-blue-400">Code & AI</span></h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">최신 웹 기술에 관심이 많으며, 사용자의 문제를 기술로 해결하는 것을 좋아합니다.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link href="/projects" className="flex items-center justify-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">프로젝트 보기 <FiArrowRight /></Link>
          <Link href="/guestbook" className="flex items-center justify-center gap-2 px-8 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:hover:bg-slate-700">AI 방명록 남기기</Link>
        </div>
      </div>
    </div>
  );
}