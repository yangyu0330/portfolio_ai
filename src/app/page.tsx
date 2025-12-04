import Link from 'next/link'
import { FiArrowRight, FiGithub, FiMail } from 'react-icons/fi'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-4xl w-full">
        {/* Hero Section */}
        <div className="space-y-8 text-center">
          {/* Badge */}
          <div className="inline-block">
            <span className="px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium border border-slate-200 dark:border-slate-700">
              🚀 신입 개발자 & 보안 엔지니어 지망생
            </span>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="block text-slate-900 dark:text-white">
                Create Products
              </span>
              <span className="block mt-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600 dark:from-blue-400 dark:to-cyan-300">
                  That Matter
                </span>
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Next.js, Python, 보안을 활용해 문제를 해결하는 개발자입니다.
              <br />
              AI와 웹 기술의 경계에서 혁신을 만들고 있습니다.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/projects"
              className="flex items-center justify-center gap-2 px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors font-medium"
            >
              프로젝트 보기 <FiArrowRight size={18} />
            </Link>
            <Link
              href="/guestbook"
              className="flex items-center justify-center gap-2 px-8 py-3 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors font-medium border border-slate-200 dark:border-slate-700"
            >
              AI 방명록 작성
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6 pt-8 border-t border-slate-200 dark:border-slate-800">
            <a
              href="https://github.com/yangyu0330"
              className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <FiGithub size={20} /> GitHub
            </a>
            <a
              href="mailto:andyworld33@gmail.com"
              className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <FiMail size={20} /> Email
            </a>
          </div>
        </div>

        {/* Stats Section (Optional) */}
        <div className="grid grid-cols-3 gap-8 mt-20 pt-12 border-t border-slate-200 dark:border-slate-800">
          <div className="text-center">
            <div className="text-3xl font-bold text-slate-900 dark:text-white">
              7
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Projects
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-slate-900 dark:text-white">
              2+
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Years Learning
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-slate-900 dark:text-white">
              ∞
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Passion
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
