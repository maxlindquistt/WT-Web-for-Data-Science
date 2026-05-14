'use client'

interface PaginationProps {
  page: number
  hasNext: boolean
  hasPrev: boolean
  onPageChange: (page: number) => void
}

export default function Pagination({ page, hasNext, hasPrev, onPageChange }: PaginationProps) {
  return (
    <nav
      className="flex items-center justify-center gap-2 mt-6"
      aria-label="Pagination"
    >
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={!hasPrev}
        className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        aria-label="Previous page"
      >
        ← Previous
      </button>

      <span className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 font-medium">
        Page {page}
      </span>

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={!hasNext}
        className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        aria-label="Next page"
      >
        Next →
      </button>
    </nav>
  )
}
