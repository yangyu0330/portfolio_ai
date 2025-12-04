import Link from 'next/link';
import { auth, signIn, signOut } from '@/auth';
import { FiLogIn, FiLogOut } from 'react-icons/fi';

export default async function Navbar() {
  const session = await auth();

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b z-50 dark:bg-slate-900/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 text-transparent bg-clip-text">
            Yang's Portfolio
          </Link>

          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-blue-500 transition">Home</Link>
            <Link href="/about" className="hover:text-blue-500 transition">About</Link>
            <Link href="/blog" className="hover:text-blue-500 transition">Blog</Link>
            <Link href="/projects" className="hover:text-blue-500 transition">Projects</Link>
            <Link href="/guestbook" className="hover:text-blue-500 transition">AI Guestbook</Link>
          </div>

          <div className="flex items-center gap-4">
            {session ? (
              <div className="flex items-center gap-4">
                <img 
                  src={session.user?.image || ''} 
                  alt="Profile" 
                  className="w-8 h-8 rounded-full border"
                />
                <form action={async () => {
                  'use server';
                  await signOut();
                }}>
                  <button className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600">
                    <FiLogOut /> 로그아웃
                  </button>
                </form>
              </div>
            ) : (
              <form action={async () => {
                'use server';
                await signIn();
              }}>
                <button className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-gray-800 transition">
                  <FiLogIn /> 로그인
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}