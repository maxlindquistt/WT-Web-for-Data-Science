'use client'

import { useState } from 'react'

interface SemanticSearchBarProps {
  onSearch: (query: string) => void
  isLoading: boolean
}

export default function SemanticSearchBar({ onSearch, isLoading }: SemanticSearchBarProps) {
  const [query, setQuery] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) onSearch(query.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <textarea
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            if (query.trim()) onSearch(query.trim())
          }
        }}
        placeholder="Describe what you're looking for… e.g. 'a tense psychological thriller set in a confined space'"
        rows={3}
        className="w-full text-sm px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        aria-label="Semantic search query"
        disabled={isLoading}
      />
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Press Enter or click Search. Results are ranked by AI relevance.
        </p>
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="px-5 py-2 text-sm font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Searching…' : 'Search'}
        </button>
      </div>
    </form>
  )
}
