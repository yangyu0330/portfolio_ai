import { createPost } from '@/app/actions';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
export default async function WritePage() {
  const session = await auth();
  if (session?.user?.email !== "andyworld33@gmail.com") redirect('/blog');
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-bold mb-8">새 글 작성</h1>
      <form action={createPost} className="space-y-6">
        <div><label className="block text-sm font-medium mb-2">제목</label><input name="title" required className="w-full p-3 rounded-lg border bg-transparent" /></div>
        <div><label className="block text-sm font-medium mb-2">요약 (Excerpt)</label><input name="excerpt" required className="w-full p-3 rounded-lg border bg-transparent" /></div>
        <div><label className="block text-sm font-medium mb-2">태그 (쉼표로 구분)</label><input name="tags" placeholder="Next.js, React, TIL" className="w-full p-3 rounded-lg border bg-transparent" /></div>
        <div><label className="block text-sm font-medium mb-2">내용</label><textarea name="content" required rows={15} className="w-full p-3 rounded-lg border bg-transparent font-mono" /></div>
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-bold">발행하기</button>
      </form>
    </div>
  );
}