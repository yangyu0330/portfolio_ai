import { auth, signIn } from '@/auth'
import { connectDB } from '@/lib/db'
import { Guestbook } from '@/lib/models'
import { getProjectsList } from '@/lib/rag'
import GuestbookForm from '@/components/GuestbookForm'
import GuestbookList from '@/components/GuestbookList'

export const dynamic = 'force-dynamic'

async function getEntries() {
  await connectDB()
  const entries = await Guestbook.find().sort({ createdAt: -1 }).lean()
  return entries.map((entry: any) => ({
    ...entry,
    _id: entry._id.toString(),
    createdAt: entry.createdAt.toISOString(),
  }))
}

export default async function GuestbookPage() {
  const session = await auth()
  const entries = await getEntries()
  const projectsList = await getProjectsList()

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 text-slate-900 dark:text-white">
          AI Guestbook
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          방명록을 남기시면{' '}
          <span className="text-slate-900 dark:text-slate-100 font-bold">
            양유상의 비서AI
          </span>
          가 자동으로 답글을 달아줍니다!
        </p>
      </div>

      {/* 프로젝트 목록 안내 */}
      <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-4 rounded-lg mb-8 card-shadow">
        <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
          💡 프로젝트에 대해 물어보기
        </h3>
        <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
          정확한 정보를 얻으려면{' '}
          <span className="font-bold">아래의 정확한 프로젝트명</span>을 사용하여
          질문해주세요.
        </p>
        <div className="flex flex-wrap gap-2">
          {projectsList && projectsList.length > 0 ? (
            projectsList.map((project) => (
              <span
                key={project}
                className="inline-block bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-100 px-3 py-1 rounded-full text-xs font-medium"
              >
                {project}
              </span>
            ))
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              프로젝트 목록을 불러올 수 없습니다.
            </p>
          )}
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 mb-12 card-shadow">
        {session ? (
          <GuestbookForm
            userImage={session.user?.image || ''}
            userName={session.user?.name || 'User'}
          />
        ) : (
          <div className="text-center py-8">
            <p className="mb-4 text-slate-600 dark:text-slate-400">
              방명록을 작성하려면 로그인이 필요합니다.
            </p>
            <form
              action={async () => {
                'use server'
                await signIn()
              }}
            >
              <button className="bg-slate-900 text-white px-6 py-2 rounded-full hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition">
                로그인하고 작성하기
              </button>
            </form>
          </div>
        )}
      </div>
      <GuestbookList
        entries={entries}
        currentUserEmail={session?.user?.email}
      />
    </div>
  )
}
