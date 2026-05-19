import useSWR from 'swr'
import type { MovieQueryParams, MoviesResponse } from '@/types/api'

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error('Failed to fetch movies')
    return res.json() as Promise<MoviesResponse>
  })

/**
 * Paginated movie list hook.
 * Key includes all filter params so changing any filter triggers a new fetch.
 */
export function useMovies(params: MovieQueryParams = {}) {
  const query = new URLSearchParams()
  if (params.page) query.set('page', String(params.page))
  if (params.limit) query.set('limit', String(params.limit))
  if (params.title) query.set('title', params.title)
  if (params.genre) query.set('genre', params.genre)
  if (params.language) query.set('language', params.language)
  if (params.release_year) query.set('release_year', params.release_year)

  const qs = query.toString()
  const key = `/api/movies${qs ? `?${qs}` : ''}`

  const { data, error, isLoading } = useSWR<MoviesResponse>(key, fetcher, {
    revalidateOnFocus: false,
    keepPreviousData: true, // keeps old data visible while next page loads
  })

  return { data, isLoading, error: error as Error | undefined }
}
