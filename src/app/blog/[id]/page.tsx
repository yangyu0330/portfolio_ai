import { connectDB } from '@/lib/db';
import { Post, Comment } from '@/lib/models';
import { auth } from '@/auth';
import { deletePost } from '@/app/actions';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { FiArrowLeft, FiCalendar, FiTrash2, FiEdit3, FiEye } from 'react-icons/fi';
import LikeButton from '@/components/LikeButton';
import ViewCounter from '@/components/ViewCounter';
import CommentSystem from '@/components/CommentSystem';

interface PostType { _id: string; title: string; content: string; excerpt: string; tags: string[]; views: number; likes: string[]; createdAt: Date; }

export default async function BlogPostPage({ params }: { params: { id: string } }) {
  await connectDB();
  let post: PostType | null = null;
  let comments = [];
  try {
    post = (await Post.findById(params.id).lean()) as unknown as PostType;
    comments = await Comment.find({ postId: params.id }).sort({ createdAt: 1 }).lean();
  } catch (e) { notFound(); }
  if (!post) notFound();
  const serializedComments = comments.map((c: any) => ({ ...c, _id: c._id.toString(), postId: c.postId.toString(), parentId: c.parentId ? c.parentId.toString() : null, createdAt: c.createdAt.toISOString() }));
  const session = await auth();
  const isAdmin = session?.user?.email === "andyworld33@gmail.com";
  const headerList = headers();
  const ip = headerList.get("x-forwarded-for")?.split(",")[0] || "unknown";
  const isLiked = post.likes ? post.likes.includes(ip) : false;

  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <ViewCounter id={params.id} />
      <div className="flex justify-between items-center mb-8">
        <Link href="/blog" className="inline-flex items-center text-sm text-gray-500 hover:text-blue-600 transition"><FiArrowLeft className="mr-2" /> 목록으로 돌아가기</Link>
        {isAdmin && (<div className="flex gap-2"><Link href={`/blog/${params.id}/edit`} className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 dark:bg-slate-800 rounded-lg text-sm hover:text-blue-600"><FiEdit3 /> 수정</Link><form action={async () => { 'use server'; await deletePost(params.id); redirect('/blog'); }}><button className="flex items-center gap-1 px-3 py-1.5 bg-red-50 dark:bg-red-900/20 text-red-600 rounded-lg text-sm hover:bg-red-100"><FiTrash2 /> 삭제</button></form></div>)}
      </div>
      <article className="prose dark:prose-invert max-w-none">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-gray-500 mb-12 pb-8 border-b border-gray-200 dark:border-slate-800">
          <div className="flex items-center gap-6"><div className="flex items-center gap-2"><FiCalendar />{new Date(post.createdAt).toLocaleDateString()}</div><div className="flex items-center gap-2"><FiEye />{post.views || 0} views</div></div>
          <LikeButton id={params.id} initialLikes={post.likes ? post.likes.length : 0} isLikedInitial={isLiked} />
        </div>
        <div className="whitespace-pre-wrap leading-relaxed text-lg text-gray-800 dark:text-gray-200 min-h-[300px]">{post.content}</div>
        <div className="mt-12 mb-20 flex gap-2">{post.tags.map((tag: string) => <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-slate-800 rounded-full text-xs font-medium text-gray-600 dark:text-gray-400">#{tag}</span>)}</div>
      </article>
      <CommentSystem postId={params.id} comments={serializedComments} currentUserEmail={session?.user?.email} />
    </div>
  );
}