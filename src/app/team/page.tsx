import {
  FiGithub,
  FiExternalLink,
  FiAward,
  FiUser,
  FiKey,
  FiCopy,
} from 'react-icons/fi'

const teamMembers = [
  { name: '이제혁', github: 'dlwpgur03', role: 'Team Leader' },
  { name: '김민우', github: 'vmaca123', role: 'Team Member' },
  { name: '박용담', github: 'ydam113', role: 'Team Member' },
  { name: '김휘제', github: 'Kim-HwiJe', role: 'Team Member' },
]

export default function TeamPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-16 text-center animate-fade-in-up">
        <h1 className="text-4xl font-bold mb-4 text-slate-900 dark:text-white">
          Team Project
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          웹보안프로그래밍 수업에서 만난 우리 팀을 소개합니다.
        </p>
      </div>

      {/* Project Info Section */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 mb-20 border border-slate-200 dark:border-slate-700 card-shadow">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
          <div className="flex-1 w-full">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 rounded-full text-xs font-bold">
                TEAM PROJECT
              </span>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                편의점 관리 앱 (Maket)
              </h2>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              효율적인 편의점 재고 및 매장 관리를 위한 웹 애플리케이션입니다.
              <br className="hidden md:block" />
              팀원들과 함께 기획부터 배포까지 전 과정을 협업하여 완성했습니다.
            </p>

            {/* Test Credentials Box */}
            <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-5 border border-slate-200 dark:border-slate-600 mb-6">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                📢 체험용 테스트 계정 정보
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Staff Account */}
                <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-600 relative group">
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 block mb-2 uppercase tracking-wide">
                    Staff (근무자)
                  </span>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm">
                      <FiUser className="text-slate-400 shrink-0" />
                      <span className="text-slate-500 w-8 text-xs">ID</span>
                      <code className="font-mono font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded">
                        staff1_1764763246710
                      </code>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <FiKey className="text-slate-400 shrink-0" />
                      <span className="text-slate-500 w-8 text-xs">PW</span>
                      <code className="font-mono font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded">
                        503469
                      </code>
                    </div>
                  </div>
                </div>

                {/* Owner Account */}
                <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-600 relative group">
                  <span className="text-xs font-bold text-purple-600 dark:text-purple-400 block mb-2 uppercase tracking-wide">
                    Owner (점주)
                  </span>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm">
                      <FiUser className="text-slate-400 shrink-0" />
                      <span className="text-slate-500 w-8 text-xs">ID</span>
                      <code className="font-mono font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded">
                        owner
                      </code>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <FiKey className="text-slate-400 shrink-0" />
                      <span className="text-slate-500 w-8 text-xs">PW</span>
                      <code className="font-mono font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded">
                        1234
                      </code>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 flex-wrap">
              <a
                href="https://maket-8ewr.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full sm:w-auto gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition text-sm font-bold dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200"
              >
                <FiExternalLink size={18} /> 서비스 바로가기 (Front-end)
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Team Members Grid */}
      <div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-2">
          <FiAward className="text-yellow-500" /> Contributors
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member) => (
            <a
              key={member.github}
              href={`https://github.com/${member.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 flex flex-col items-center text-center card-shadow hover:-translate-y-1 transition-all duration-300 cursor-pointer block"
            >
              <div className="relative w-24 h-24 mb-4">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 blur opacity-20 group-hover:opacity-40 transition"></div>
                <img
                  src={`https://github.com/${member.github}.png`}
                  alt={member.name}
                  className="relative w-full h-full rounded-full object-cover border-2 border-white dark:border-slate-700 shadow-sm"
                />
              </div>

              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {member.name}
              </h4>

              <span
                className={`text-xs px-2.5 py-1 rounded-full font-bold mb-4 ${
                  member.role === 'Team Leader'
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 ring-1 ring-blue-500/20'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
                }`}
              >
                {member.role}
              </span>

              <div className="flex items-center gap-2 text-sm text-slate-500 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-white transition-colors">
                <FiGithub size={18} />
                <span className="text-xs">View Profile</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
