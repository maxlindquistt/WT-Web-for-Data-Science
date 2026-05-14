/**
 * Pure aggregation utilities that transform raw Movie arrays into
 * Chart.js-ready datasets. All functions are side-effect free.
 */

import type { Genre, Movie } from '@/types/api'

/** Safely parse a JSON-encoded string field; returns [] on failure.
 *  The WT1 API serialises these fields with Python-style single quotes,
 *  so we normalise to double quotes before parsing.
 */
function safeJsonParse<T>(raw: string | null | undefined): T[] {
  if (!raw) return []
  try {
    // First attempt: valid JSON
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    try {
      // Second attempt: replace Python-style single quotes with double quotes.
      // Genre/company names don't contain apostrophes so this is safe here.
      const fixed = raw.replace(/'/g, '"')
      const parsed = JSON.parse(fixed)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }
}

// ---------------------------------------------------------------------------
// Genre bar chart
// ---------------------------------------------------------------------------

export interface GenreCount {
  genre: string
  count: number
}

/**
 * Count movies per genre and return the top N genres sorted by count.
 * Each movie can belong to multiple genres (parsed from Movie.Genres JSON).
 */
export function aggregateByGenre(movies: Movie[], topN = 15): GenreCount[] {
  const counts = new Map<string, number>()

  for (const movie of movies) {
    const genres = safeJsonParse<Genre>(movie.Genres)
    for (const g of genres) {
      if (g.name) {
        counts.set(g.name, (counts.get(g.name) ?? 0) + 1)
      }
    }
  }

  return [...counts.entries()]
    .map(([genre, count]) => ({ genre, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, topN)
}

// ---------------------------------------------------------------------------
// Movies-by-year line chart
// ---------------------------------------------------------------------------

export interface YearCount {
  year: number
  count: number
}

/**
 * Count movies per release year, filtered to a sensible range.
 * ReleaseDate is "YYYY-MM-DD" — we extract the year prefix.
 */
export function aggregateByYear(
  movies: Movie[],
  minYear = 1900,
  maxYear = new Date().getFullYear()
): YearCount[] {
  const counts = new Map<number, number>()

  for (const movie of movies) {
    if (!movie.ReleaseDate) continue
    const year = parseInt(movie.ReleaseDate.slice(0, 4), 10)
    if (isNaN(year) || year < minYear || year > maxYear) continue
    counts.set(year, (counts.get(year) ?? 0) + 1)
  }

  return [...counts.entries()]
    .map(([year, count]) => ({ year, count }))
    .sort((a, b) => a.year - b.year)
}

// ---------------------------------------------------------------------------
// Rating histogram
// ---------------------------------------------------------------------------

export interface RatingBucket {
  label: string // e.g. "7.0–7.5"
  min: number
  count: number
}

/**
 * Group movies into VoteAverage buckets of a given size.
 * Returns buckets for the full 0–10 range.
 */
export function buildRatingBuckets(movies: Movie[], bucketSize = 0.5): RatingBucket[] {
  const numBuckets = Math.round(10 / bucketSize)
  const buckets: RatingBucket[] = Array.from({ length: numBuckets }, (_, i) => {
    const min = i * bucketSize
    const max = min + bucketSize
    return {
      label: `${min.toFixed(1)}–${max.toFixed(1)}`,
      min,
      count: 0,
    }
  })

  for (const movie of movies) {
    const v = movie.VoteAverage
    if (v == null || v < 0 || v > 10) continue
    const idx = Math.min(Math.floor(v / bucketSize), numBuckets - 1)
    buckets[idx].count++
  }

  return buckets
}

// ---------------------------------------------------------------------------
// Budget vs revenue scatter chart
// ---------------------------------------------------------------------------

export interface BudgetRevenuePoint {
  x: number // budget in millions USD
  y: number // revenue in millions USD
  label: string // movie title (for tooltip)
}

/**
 * Build scatter points for budget vs revenue.
 * Filters out movies with zero/missing financial data.
 * Values are converted to millions for readability on the chart axis.
 */
export function buildBudgetRevenuePoints(movies: Movie[]): BudgetRevenuePoint[] {
  const points: BudgetRevenuePoint[] = []

  for (const movie of movies) {
    if (!movie.Budget || !movie.Revenue || movie.Budget <= 0 || movie.Revenue <= 0) continue
    points.push({
      x: Math.round(movie.Budget / 1_000_000),
      y: Math.round(movie.Revenue / 1_000_000),
      label: movie.Title,
    })
  }

  return points
}

// ---------------------------------------------------------------------------
// Aggregated payload returned by /api/chart-data
// ---------------------------------------------------------------------------

export interface ChartData {
  genreCounts: GenreCount[]
  yearCounts: YearCount[]
  ratingBuckets: RatingBucket[]
  budgetRevenuePoints: BudgetRevenuePoint[]
  /** Total number of movies used to build these datasets */
  sampleSize: number
}
