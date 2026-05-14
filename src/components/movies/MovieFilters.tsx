'use client'

import { useCallback, useState } from 'react'

const GENRES = [
  'Action', 'Adventure', 'Animation', 'Comedy', 'Crime',
  'Documentary', 'Drama', 'Family', 'Fantasy', 'History',
  'Horror', 'Music', 'Mystery', 'Romance', 'Science Fiction',
  'Thriller', 'War', 'Western',
]

export interface Filters {
  title: string
  genre: string
  language: string
  release_year: string
}

interface MovieFiltersProps {
  filters: Filters
  onChange: (filters: Filters) => void
}

export default function MovieFilters({ filters, onChange }: MovieFiltersProps) {
  const [titleInput, setTitleInput] = useState(filters.title)

  const update = useCallback(
    (patch: Partial<Filters>) => onChange({ ...filters, ...patch }),
    [filters, onChange]
  )

  // Only trigger title search on Enter or blur to avoid firing on every keystroke
  const commitTitle = () => update({ title: titleInput })

  return (
    <div className="flex flex-wrap gap-3 items-end">
      {/* Title search */}
      <div className="flex-1 min-w-48">
        <label
          htmlFor="filter-title"
          className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1"
        >
          Title
        </label>
        <div className="flex gap-1">
          <input
            id="filter-title"
            type="text"
            value={titleInput}
            onChange={(e) => setTitleInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && commitTitle()}
            onBlur={commitTitle}
            placeholder="Search titles…"
            className="flex-1 text-sm px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Genre */}
      <div>
        <label
          htmlFor="filter-genre"
          className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1"
        >
          Genre
        </label>
        <select
          id="filter-genre"
          value={filters.genre}
          onChange={(e) => update({ genre: e.target.value })}
          className="text-sm px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All genres</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      {/* Language */}
      <div>
        <label
          htmlFor="filter-language"
          className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1"
        >
          Language
        </label>
        <input
          id="filter-language"
          type="text"
          value={filters.language}
          onChange={(e) => update({ language: e.target.value })}
          placeholder="e.g. en, fr"
          maxLength={5}
          className="w-24 text-sm px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Year */}
      <div>
        <label
          htmlFor="filter-year"
          className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1"
        >
          Year
        </label>
        <input
          id="filter-year"
          type="number"
          value={filters.release_year}
          onChange={(e) => update({ release_year: e.target.value })}
          placeholder="e.g. 1994"
          min={1888}
          max={new Date().getFullYear()}
          className="w-28 text-sm px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Clear */}
      {(filters.title || filters.genre || filters.language || filters.release_year) && (
        <button
          onClick={() => {
            setTitleInput('')
            onChange({ title: '', genre: '', language: '', release_year: '' })
          }}
          className="text-sm px-3 py-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
        >
          Clear
        </button>
      )}
    </div>
  )
}
