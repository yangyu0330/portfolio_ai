import { FiUser, FiCalendar, FiBookOpen } from 'react-icons/fi'
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiNodedotjs,
  SiGithub,
  SiVercel,
} from 'react-icons/si'
export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <section className="mb-20 text-center animate-fade-in-up">
        <h1 className="text-5xl font-bold mb-6">
          <span className="gradient-text">성장하는 개발자</span>, 양유상입니다.
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
          사용자에게 더 나은 경험을 제공하기 위해 끊임없이 고민합니다.
          <br />
          최신 기술 트렌드인 AI와 웹 개발의 융합에 깊은 관심을 가지고 있으며,
          <br />
          안정적이고 확장 가능한 시스템을 구축하는 것을 목표로 합니다.
        </p>
      </section>

      <section className="mb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <FiBookOpen className="w-6 h-6 text-slate-700 dark:text-slate-300" />
          </div>
          <h2 className="text-3xl font-bold">Tech Stack</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              name: 'Next.js',
              icon: SiNextdotjs,
              color: 'text-slate-900 dark:text-white',
            },
            { name: 'React', icon: SiReact, color: 'text-blue-500' },
            { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600' },
            {
              name: 'Tailwind CSS',
              icon: SiTailwindcss,
              color: 'text-cyan-500',
            },
            { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-500' },
            { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600' },
            {
              name: 'GitHub',
              icon: SiGithub,
              color: 'text-slate-800 dark:text-white',
            },
            {
              name: 'Vercel',
              icon: SiVercel,
              color: 'text-slate-900 dark:text-white',
            },
          ].map((tech) => (
            <div
              key={tech.name}
              className="flex flex-col items-center p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-300 card-shadow"
            >
              <tech.icon className={`w-10 h-10 mb-3 ${tech.color}`} />
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <FiCalendar className="w-6 h-6 text-slate-700 dark:text-slate-300" />
          </div>
          <h2 className="text-3xl font-bold">My Journey</h2>
        </div>
        <div className="relative border-l-2 border-slate-300 dark:border-slate-700 ml-4 space-y-12">
          {[
            {
              year: '2025 (현재)',
              title: 'AI & Full-Stack 프로젝트 진행',
              desc: 'Next.js와 Gemini AI를 연동한 포트폴리오 사이트 개발 및 배포. 최신 웹 기술 스택을 활용한 개인 프로젝트 고도화 진행 중.',
            },
            {
              year: '2024',
              title: '웹 개발 심화 학습',
              desc: 'Node.js 및 React 생태계 전반적인 학습 완료. GitHub Actions를 활용한 CI/CD 파이프라인 구축 경험.',
            },
            {
              year: '2023',
              title: '정보통신대대 전역 복무',
              desc: '정보통신대대 통신병으로서 예초를 열심히 했음.',
            },
            {
              year: '2023',
              title: '첫 웹 프로젝트 시작',
              desc: 'HTML/CSS/JS를 활용한 기초 웹 사이트 제작. 프론트엔드 개발의 흥미를 느끼고 본격적인 학습 시작.',
            },
            {
              year: '2022',
              title: '대학교 입학',
              desc: '컴퓨터공학 관련 전공 기초 지식 습득 (자료구조, 알고리즘, 네트워크).',
            },
          ].map((item, index) => (
            <div key={index} className="relative pl-8">
              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-slate-400 dark:bg-slate-600 rounded-full border-4 border-white dark:border-slate-950"></div>
              <span className="text-sm text-slate-600 dark:text-slate-400 font-bold mb-1 block">
                {item.year}
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
