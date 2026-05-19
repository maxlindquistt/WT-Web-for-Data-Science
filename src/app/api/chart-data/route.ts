import { fetchMoviesParallel } from '@/lib/api'
import {
  aggregateByGenre,
  aggregateByYear,
  buildBudgetRevenuePoints,
  buildRatingBuckets,
  type ChartData,
} from '@/lib/chartHelpers'

/**
 * 
 * Fetches a representative sample of movies from the WT1 API in parallel,
 * aggregates them server-side, and caches the result for one hour.
 *
 * All dashboard chart components call this single endpoint so the
 * expensive parallel fetch only happens once per cache period.
 */
export const revalidate = 3600 // re-fetch from WT1 API once per hour

export async function GET() {
  try {
    // Fetch 25 pages × 500 movies = up to 12 500 movies in parallel.
    // This covers ~27% of the 45k dataset — statistically representative
    // for genre/year/rating distributions.
    const movies = await fetchMoviesParallel(25, 500)

    // For budget/revenue we only need movies with financial data.
    // Fetching a separate smaller batch avoids skewing genre counts.
    const financialMovies = await fetchMoviesParallel(4, 500)

    const payload: ChartData = {
      genreCounts: aggregateByGenre(movies),
      yearCounts: aggregateByYear(movies),
      ratingBuckets: buildRatingBuckets(movies),
      budgetRevenuePoints: buildBudgetRevenuePoints(financialMovies),
      sampleSize: movies.length,
    }

    return Response.json(payload)
  } catch (error) {
    console.error('[chart-data] Failed to build chart data:', error)
    return Response.json({ error: 'Failed to load chart data' }, { status: 500 })
  }
}
