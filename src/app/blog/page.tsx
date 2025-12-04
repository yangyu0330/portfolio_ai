import Link from 'next/link';
import { connectDB } from '@/lib/db';
import { Post } from '@/lib/models';
import { auth } from '@/auth';
import { FiCalendar, FiEdit, FiEye, FiHeart } from 'react-icons/fi';
export const dynamic = 'force-dynamic';
async function getPosts() { await connectDB(); const posts = await Post.find().sort({ createdAt: -1 }).lean(); return posts.map((post: any) => ({ ...post, _id: post._id.toString(), createdAt: post.createdAt.toISOString() })); }
export default async function BlogPage() {
  const posts = await getPosts();
  const session = await auth();
  const isAdmin = session?.user?.email === "andyworld33@gmail.com";
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="flex justify-between items-end mb-16">
        <div><h1 className="text-4xl font-bold mb-4">Dev Log</h1><p className="text-gray-600 dark:text-gray-400">개발 과정에서의 삽질과 배움을 기록하는 공간입니다.</p></div>
        {isAdmin && (<Link href="/blog/write" className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"><FiEdit /> 글쓰기</Link>)}
      </div>
      <div className="grid gap-8">
        {posts.length === 0 ? <p className="text-center text-gray-500 py-20">아직 작성된 글이 없습니다.</p> : posts.map((post) => (
          <Link key={post._id} href={`/blog/${post._id}`} className="group block p-8 bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 hover:shadow-lg transition hover:border-blue-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
              <h2 className="text-2xl font-bold group-hover:text-blue-600 transition">{post.title}</h2>
              <div className="flex items-center gap-4 text-sm text-gray-500"><div className="flex items-center gap-1"><FiCalendar />{new Date(post.createdAt).toLocaleDateString()}</div><div className="flex items-center gap-1"><FiEye />{post.views || 0}</div><div className="flex items-center gap-1"><FiHeart />{post.likes ? post.likes.length : 0}</div></div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-2">{post.excerpt}</p>
            <div className="flex gap-2">{post.tags.map((tag: string) => <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-slate-800 rounded-full text-xs font-medium text-gray-600 dark:text-gray-300">#{tag}</span>)}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}