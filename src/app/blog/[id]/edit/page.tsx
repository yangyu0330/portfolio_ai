import { updatePost } from '@/app/actions'
import { connectDB } from '@/lib/db'
import { Post } from '@/lib/models'
import { auth } from '@/auth'
import { redirect, notFound } from 'next/navigation'

interface PostType {
  _id: string
  title: string
  content: string
  excerpt: string
  tags: string[]
}

export default async function EditPage({ params }: { params: { id: string } }) {
  const session = await auth()
  if (session?.user?.email !== 'andyworld33@gmail.com') {
    redirect('/blog')
  }

  await connectDB()
  let post: PostType | null = null
  try {
    // [FIX] 타입 캐스팅 복구 (빌드 오류 방지)
    post = (await Post.findById(params.id).lean()) as unknown as PostType
  } catch (e) {
    notFound()
  }

  if (!post) notFound()

  const updatePostWithId = updatePost.bind(null, params.id)

  // [FIX] 래퍼 함수 복구 (form action 타입 불일치 해결)
  async function handleUpdate(formData: FormData) {
    'use server'
    await updatePostWithId(formData)
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-8 text-slate-900 dark:text-white">
        글 수정하기
      </h1>
      <form action={handleUpdate} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            제목
          </label>
          <input
            name="title"
            defaultValue={post.title}
            required
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            요약
          </label>
          <input
            name="excerpt"
            defaultValue={post.excerpt}
            required
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            태그
          </label>
          <input
            name="tags"
            defaultValue={post.tags.join(', ')}
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
            내용
          </label>
          <textarea
            name="content"
            defaultValue={post.content}
            required
            rows={15}
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-slate-900 text-white py-3 rounded-lg hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 font-bold transition"
        >
          수정 완료
        </button>
      </form>
    </div>
  )
}
