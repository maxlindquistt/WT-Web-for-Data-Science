import Link from 'next/link'
import type { SearchResult } from '@/app/api/search/route'
import type { Genre } from '@/types/api'

function parseGenres(raw: string): Genre[] {
  try {
    return JSON.parse(raw.replace(/'/g, '"'))
  } catch {
    return []
  }
}

export default function SearchResults({ results }: { results: SearchResult[] }) {
  if (results.length === 0) return null

  return (
    <section aria-label="Search results">
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        {results.length} results ranked by relevance
      </p>
      <ol className="space-y-3">
        {results.map(({ movie, reason }, i) => {
          const year = movie.ReleaseDate?.slice(0, 4) ?? '—'
          const genres = parseGenres(movie.Genres).slice(0, 3)

          return (
            <li key={movie.ID}>
              <Link href={`/dashboard/movies/${movie.ID}`} className="group block">
                <article className="flex gap-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 group-hover:border-indigo-400 dark:group-hover:border-indigo-500 group-hover:shadow-md transition-all">
                  <span className="shrink-0 w-6 text-sm font-medium text-gray-400 dark:text-gray-500 pt-0.5">
                    {i + 1}.
                  </span>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {movie.Title}
                    </h3>

                    <p className="text-xs text-gray-500 dark:text-gray-400">{year}</p>

                    {reason && (
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 italic">
                        {reason}
                      </p>
                    )}

                    {movie.Overview && (
                      <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
                        {movie.Overview}
                      </p>
                    )}

                    {genres.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {genres.map((g) => (
                          <span
                            key={g.id}
                            className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                          >
                            {g.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </Link>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
