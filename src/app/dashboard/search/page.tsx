'use client'

import { useSemanticSearch } from '@/hooks/useSemanticSearch'
import SemanticSearchBar from '@/components/search/SemanticSearchBar'
import SearchResults from '@/components/search/SearchResults'

export default function SearchPage() {
  const { results, isLoading, error, search } = useSemanticSearch()

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Semantic Search</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Describe a movie in natural language — the AI finds the best matches by meaning.
        </p>
      </div>

      <SemanticSearchBar onSearch={search} isLoading={isLoading} />

      {isLoading && (
        <div className="space-y-3" aria-live="polite" aria-label="Loading results">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 h-24"
            />
          ))}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-950 dark:border-red-800 p-4 text-sm text-red-700 dark:text-red-400"
        >
          {error}
        </div>
      )}

      {!isLoading && <SearchResults results={results} />}

      {!isLoading && results.length === 0 && !error && (
        <div className="text-center py-16 text-gray-400 dark:text-gray-500 text-sm space-y-2">
          <p className="text-4xl">🎬</p>
          <p>Try something like:</p>
          <ul className="space-y-1 text-gray-500 dark:text-gray-400">
            <li>&ldquo;a dark sci-fi film about humanity&rsquo;s survival&rdquo;</li>
            <li>&ldquo;romantic comedy set in New York&rdquo;</li>
            <li>&ldquo;tense heist movie with a twist ending&rdquo;</li>
          </ul>
        </div>
      )}
    </div>
  )
}
