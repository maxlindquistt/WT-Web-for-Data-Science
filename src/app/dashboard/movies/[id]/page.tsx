import { fetchCredits, fetchMovieById } from '@/lib/api'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { CastMember, CrewMember, Genre } from '@/types/api'

function parseJson<T>(raw: string | null | undefined): T[] {
  if (!raw) return []
  try {
    return JSON.parse(raw.replace(/'/g, '"'))
  } catch {
    return []
  }
}

function formatMoney(amount: number) {
  if (!amount || amount <= 0) return '—'
  return `$${(amount / 1_000_000).toFixed(1)}M`
}

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const movieId = Number(id)

  if (isNaN(movieId)) notFound()

  const [movieResult, creditsResult] = await Promise.allSettled([
    fetchMovieById(movieId),
    fetchCredits(movieId),
  ])

  if (movieResult.status === 'rejected') notFound()

  const { movie } = movieResult.value
  const credits = creditsResult.status === 'fulfilled' ? creditsResult.value : null

  const genres = parseJson<Genre>(movie.Genres)
  const cast = parseJson<CastMember>(credits?.Cast).slice(0, 12)
  const crew = parseJson<CrewMember>(credits?.Crew)
  const directors = crew.filter((c) => c.job === 'Director')

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Back link */}
      <Link
        href="/dashboard/movies"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
      >
        ← Back to browse
      </Link>

      {/* Header */}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{movie.Title}</h1>

        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
          {movie.ReleaseDate && <span>{movie.ReleaseDate.slice(0, 4)}</span>}
          {movie.Runtime > 0 && <span>{movie.Runtime} min</span>}
          {movie.OriginalLanguage && (
            <span className="uppercase font-mono text-xs border border-gray-300 dark:border-gray-600 px-1.5 py-0.5 rounded">
              {movie.OriginalLanguage}
            </span>
          )}
          {movie.VoteAverage > 0 && (
            <span className="flex items-center gap-1 font-semibold text-yellow-600 dark:text-yellow-400">
              ★ {movie.VoteAverage.toFixed(1)}
              <span className="text-gray-400 font-normal">
                ({movie.VoteCount.toLocaleString()} votes)
              </span>
            </span>
          )}
        </div>

        {genres.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {genres.map((g) => (
              <span
                key={g.id}
                className="text-xs px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
              >
                {g.name}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Overview */}
      {movie.Overview && (
        <section>
          <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
            Overview
          </h2>
          <p className="text-gray-800 dark:text-gray-200 leading-relaxed">{movie.Overview}</p>
        </section>
      )}

      {/* Details grid */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Budget', value: formatMoney(movie.Budget) },
          { label: 'Revenue', value: formatMoney(movie.Revenue) },
          { label: 'Director', value: directors.map((d) => d.name).join(', ') || '—' },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-3"
          >
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{label}</p>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{value}</p>
          </div>
        ))}

        {/* IMDB card with external link */}
        <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-3">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">IMDB</p>
          {movie.IMDBID ? (
            <a
              href={`https://www.imdb.com/title/${movie.IMDBID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              aria-label={`View ${movie.Title} on IMDB`}
            >
              {movie.Title} ↗
            </a>
          ) : (
            <p className="text-sm font-medium text-gray-900 dark:text-white">—</p>
          )}
        </div>
      </section>

      {/* Cast */}
      {cast.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
            Cast
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {cast.map((member, i) => (
              <div
                key={i}
                className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-3"
              >
                <p className="text-sm font-medium text-gray-900 dark:text-white line-clamp-1">
                  {member.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mt-0.5">
                  {member.character}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
