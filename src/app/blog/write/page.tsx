import { createPost } from '@/app/actions'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
export default async function WritePage() {
  const session = await auth()
  if (session?.user?.email !== 'andyworld33@gmail.com') redirect('/blog')
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-8 text-slate-900 dark:text-white">
        새 글 작성
      </h1>
      <form action={createPost} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            제목
          </label>
          <input
            name="title"
            required
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            요약 (Excerpt)
          </label>
          <input
            name="excerpt"
            required
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            태그 (쉼표로 구분)
          </label>
          <input
            name="tags"
            placeholder="Next.js, React, TIL"
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            내용
          </label>
          <textarea
            name="content"
            required
            rows={15}
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-slate-900 text-white py-3 rounded-lg hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 font-bold transition"
        >
          발행하기
        </button>
      </form>
    </div>
  )
}
