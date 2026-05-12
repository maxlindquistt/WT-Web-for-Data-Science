import Link from 'next/link'
import UserMenu from '@/components/auth/UserMenu'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 max-w-7xl h-14 flex items-center justify-between">
        <nav className="flex items-center gap-6" aria-label="Main navigation">
          <Link
            href="/dashboard"
            className="font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Movie Explorer
          </Link>
          <Link
            href="/dashboard/movies"
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            Browse
          </Link>
          <Link
            href="/dashboard/search"
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            Search
          </Link>
        </nav>
        <UserMenu />
      </div>
    </header>
  )
}
