import { FiGithub, FiStar, FiGitBranch } from 'react-icons/fi'
interface Repo {
  id: number
  name: string
  description: string
  html_url: string
  stargazers_count: number
  language: string
  updated_at: string
}
async function getRepos() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'yangyu0330'
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
      { next: { revalidate: 3600 } }
    )
    if (!res.ok) throw new Error('Failed to fetch repos')
    const repos: Repo[] = await res.json()
    return repos
  } catch (error) {
    console.error(error)
    return []
  }
}
export default async function ProjectsPage() {
  const repos = await getRepos()
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4 text-slate-900 dark:text-white">
          My Projects
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          GitHub API를 통해 실시간으로 불러온 프로젝트 목록입니다.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition hover:border-slate-400 dark:hover:border-slate-500 card-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <FiGithub className="w-6 h-6 text-slate-700 dark:text-slate-300" />
              <span className="text-xs font-mono bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded text-slate-700 dark:text-slate-200">
                {repo.language || 'Code'}
              </span>
            </div>
            <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white group-hover:text-slate-700 dark:group-hover:text-slate-200 transition">
              {repo.name}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2 h-10">
              {repo.description || '프로젝트 설명이 없습니다.'}
            </p>
            <div className="flex gap-4 text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-1">
                <FiStar className="text-yellow-500" />
                <span>{repo.stargazers_count}</span>
              </div>
              <div className="flex items-center gap-1">
                <FiGitBranch className="text-green-500" />
                <span>
                  Updated: {new Date(repo.updated_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
