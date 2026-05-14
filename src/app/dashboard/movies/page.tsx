'use client'

import { useState } from 'react'
import { useMovies } from '@/hooks/useMovies'
import MovieCard from '@/components/movies/MovieCard'
import MovieCardSkeleton from '@/components/movies/MovieCardSkeleton'
import MovieFilters, { type Filters } from '@/components/movies/MovieFilters'
import Pagination from '@/components/movies/Pagination'

const EMPTY_FILTERS: Filters = { title: '', genre: '', language: '', release_year: '' }

export default function MoviesPage() {
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS)

  const { data, isLoading, error } = useMovies({
    page,
    limit: 20,
    title: filters.title || undefined,
    genre: filters.genre || undefined,
    language: filters.language || undefined,
    release_year: filters.release_year || undefined,
  })

  function handleFilterChange(next: Filters) {
    setFilters(next)
    setPage(1) // reset to page 1 on any filter change
  }

  const movies = data?.movies ?? []

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Browse Movies</h1>
          {data && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              {data.count.toLocaleString()} movies found
            </p>
          )}
        </div>
      </div>

      <MovieFilters filters={filters} onChange={handleFilterChange} />

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-950 dark:border-red-800 p-4 text-sm text-red-700 dark:text-red-400"
        >
          Failed to load movies. Please try again.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {isLoading
          ? Array.from({ length: 20 }).map((_, i) => <MovieCardSkeleton key={i} />)
          : movies.map(({ movie }) => <MovieCard key={movie.ID} movie={movie} />)}
      </div>

      {!isLoading && movies.length === 0 && !error && (
        <p className="text-center text-gray-500 dark:text-gray-400 py-12">
          No movies found. Try adjusting your filters.
        </p>
      )}

      <Pagination
        page={page}
        hasNext={data?.nextPage !== null && data?.nextPage !== undefined}
        hasPrev={page > 1}
        onPageChange={setPage}
      />
    </div>
  )
}
