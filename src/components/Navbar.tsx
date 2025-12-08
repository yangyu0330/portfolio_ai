import Link from 'next/link'
import { auth, signIn, signOut } from '@/auth'
import { FiLogIn, FiLogOut, FiMenu, FiX } from 'react-icons/fi'

export default async function Navbar() {
  const session = await auth()

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-xl border-b border-gray-100/50 z-50 dark:bg-slate-950/95 dark:border-slate-800/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight hover:opacity-80 transition"
          >
            <span className="bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 dark:from-white dark:via-gray-200 dark:to-white text-transparent bg-clip-text">
              YangYuSang
            </span>
          </Link>

          <div className="hidden md:flex space-x-1">
            {[
              { href: '/', label: 'Home' },
              { href: '/about', label: 'About' },
              { href: '/blog', label: 'Blog' },
              { href: '/projects', label: 'Projects' },
              { href: '/guestbook', label: 'Guestbook' },
              { href: '/team', label: 'Team' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 rounded-md transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {session ? (
              <div className="flex items-center gap-3">
                <img
                  src={session.user?.image || ''}
                  alt="Profile"
                  className="w-8 h-8 rounded-full border border-gray-200 dark:border-slate-700 hover:opacity-80 transition"
                />
                <form
                  action={async () => {
                    'use server'
                    await signOut()
                  }}
                >
                  <button className="hidden sm:flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors">
                    <FiLogOut size={16} /> 로그아웃
                  </button>
                </form>
              </div>
            ) : (
              <form
                action={async () => {
                  'use server'
                  await signIn()
                }}
              >
                <button className="flex items-center gap-2 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 dark:hover:opacity-80 transition-opacity">
                  <FiLogIn size={16} /> 로그인
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
