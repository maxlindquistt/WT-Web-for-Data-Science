import Link from 'next/link'
import type { Genre, Movie } from '@/types/api'

function parseGenres(raw: string): Genre[] {
  try {
    return JSON.parse(raw.replace(/'/g, '"'))
  } catch {
    return []
  }
}

function ratingColor(v: number) {
  if (v >= 7) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
  if (v >= 5) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
  return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
}

export default function MovieCard({ movie }: { movie: Movie }) {
  const year = movie.ReleaseDate?.slice(0, 4) ?? '—'
  const genres = parseGenres(movie.Genres).slice(0, 3)
  const rating = movie.VoteAverage

  return (
    <Link href={`/dashboard/movies/${movie.ID}`} className="group block">
      <article className="h-full rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 flex flex-col gap-2 group-hover:border-indigo-400 dark:group-hover:border-indigo-500 group-hover:shadow-md transition-all">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="font-semibold text-gray-900 dark:text-white text-sm leading-snug line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
            title={movie.Title}
          >
            {movie.Title}
          </h3>
          {rating > 0 && (
            <span
              className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${ratingColor(rating)}`}
              aria-label={`Rating: ${rating}`}
            >
              ★ {rating.toFixed(1)}
            </span>
          )}
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400">{year}</p>

        {movie.Overview && (
          <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
            {movie.Overview}
          </p>
        )}

        {genres.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto pt-1">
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
      </article>
    </Link>
  )
}
