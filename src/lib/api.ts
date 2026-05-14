/**
 * Typed fetch wrappers for the WT1 Movies REST API.
 * Base URL is configured via NEXT_PUBLIC_API_BASE_URL.
 */

import type {
  Credit,
  MovieQueryParams,
  MovieWithLinks,
  MoviesResponse,
  RatingQueryParams,
  RatingsResponse,
} from '@/types/api'

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

if (!BASE_URL) {
  throw new Error('NEXT_PUBLIC_API_BASE_URL is not set')
}

/** Build a query string from a params object, omitting undefined/null values. */
function buildQuery(params: Record<string, string | number | undefined | null>): string {
  const searchParams = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value))
    }
  }
  const qs = searchParams.toString()
  return qs ? `?${qs}` : ''
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function parseMoviesResponse(raw: any[]): MoviesResponse {
  let count = 0
  let nextPage: number | null = null
  let prevPage: number | null = null
  const movies: MovieWithLinks[] = []

  for (const item of raw) {
    if ('movie' in item) {
      movies.push(item as MovieWithLinks)
    } else if ('count' in item) {
      count = item.count
    } else if ('pages' in item) {
      // pages is an array of HATEOAS links for pagination
      for (const link of item.pages) {
        if (link.rel === 'next') {
          const url = new URL(link.href, BASE_URL)
          nextPage = Number(url.searchParams.get('page'))
        } else if (link.rel === 'prev') {
          const url = new URL(link.href, BASE_URL)
          prevPage = Number(url.searchParams.get('page'))
        }
      }
    }
  }

  return { movies, count, nextPage, prevPage }
}

/** Fetch a paginated, optionally filtered list of movies. */
export async function fetchMovies(params: MovieQueryParams = {}): Promise<MoviesResponse> {
  const query = buildQuery(params as Record<string, string | number | undefined>)
  const res = await fetch(`${BASE_URL}/movies${query}`, { cache: 'no-store' })

  if (!res.ok) {
    throw new Error(`Failed to fetch movies: ${res.status} ${res.statusText}`)
  }

  const raw = await res.json()
  return parseMoviesResponse(Array.isArray(raw) ? raw : [])
}

/** Fetch a single movie by ID. */
export async function fetchMovieById(id: number): Promise<MovieWithLinks> {
  const res = await fetch(`${BASE_URL}/movies/${id}`, { cache: 'no-store' })

  if (!res.ok) {
    throw new Error(`Failed to fetch movie ${id}: ${res.status} ${res.statusText}`)
  }

  return res.json()
}

/** Fetch a paginated list of ratings, optionally filtered by movie. */
export async function fetchRatings(params: RatingQueryParams = {}): Promise<RatingsResponse> {
  const query = buildQuery(params as Record<string, string | number | undefined>)
  const res = await fetch(`${BASE_URL}/ratings${query}`, { cache: 'no-store' })

  if (!res.ok) {
    throw new Error(`Failed to fetch ratings: ${res.status} ${res.statusText}`)
  }

  const raw = await res.json()

  // Ratings response may follow the same mixed-array HATEOAS pattern
  if (Array.isArray(raw)) {
    let count = 0
    let nextPage: number | null = null
    let prevPage: number | null = null
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ratings: any[] = []

    for (const item of raw) {
      if ('rating' in item || ('ID' in item && 'Rating' in item)) {
        ratings.push('rating' in item ? item.rating : item)
      } else if ('count' in item) {
        count = item.count
      } else if ('pages' in item) {
        for (const link of item.pages) {
          if (link.rel === 'next') {
            const url = new URL(link.href)
            nextPage = Number(url.searchParams.get('page'))
          } else if (link.rel === 'prev') {
            const url = new URL(link.href)
            prevPage = Number(url.searchParams.get('page'))
          }
        }
      }
    }

    return { ratings, count, nextPage, prevPage }
  }

  return { ratings: raw, count: raw.length, nextPage: null, prevPage: null }
}

/** Fetch credits for a specific movie by movie ID. */
export async function fetchCredits(movieId: number): Promise<Credit> {
  const res = await fetch(`${BASE_URL}/credits/${movieId}`, { cache: 'no-store' })

  if (!res.ok) {
    throw new Error(`Failed to fetch credits for movie ${movieId}: ${res.status} ${res.statusText}`)
  }

  const raw = await res.json()
  // Credits may be wrapped in a { credit: {...} } envelope
  return raw.credit ?? raw
}

/**
 * Fetch multiple pages of movies in parallel.
 * Used by chart aggregation to build a large representative sample efficiently.
 *
 * @param totalPages - Number of pages to fetch concurrently
 * @param limitPerPage - Movies per page (max supported by the API)
 * @param params - Additional filters applied to every page request
 */
export async function fetchMoviesParallel(
  totalPages: number,
  limitPerPage = 500,
  params: Omit<MovieQueryParams, 'page' | 'limit'> = {}
) {
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)

  const results = await Promise.all(
    pageNumbers.map((page) => fetchMovies({ ...params, page, limit: limitPerPage }))
  )

  return results.flatMap((r) => r.movies.map((m) => m.movie))
}
