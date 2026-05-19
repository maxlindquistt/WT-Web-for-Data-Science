'use client'

import dynamic from 'next/dynamic'
import { useChartData } from '@/hooks/useChartData'
import ChartSkeleton from '@/components/ui/ChartSkeleton'

// Dynamic imports prevent Chart.js from running during SSR
const GenreBarChart = dynamic(() => import('@/components/charts/GenreBarChart'), { ssr: false })
const RatingHistogram = dynamic(() => import('@/components/charts/RatingHistogram'), { ssr: false })
const MoviesByYearChart = dynamic(() => import('@/components/charts/MoviesByYearChart'), {
  ssr: false,
})
const BudgetRevenueChart = dynamic(() => import('@/components/charts/BudgetRevenueChart'), {
  ssr: false,
})

export default function DashboardPage() {
  const { data, isLoading, error } = useChartData()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        {data && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Based on a sample of {data.sampleSize.toLocaleString()} movies
          </p>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-950 dark:border-red-800 p-4 text-sm text-red-700 dark:text-red-400"
        >
          Failed to load chart data. Please refresh the page.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {isLoading || !data ? (
          <>
            <ChartSkeleton />
            <ChartSkeleton />
            <ChartSkeleton />
            <ChartSkeleton />
          </>
        ) : (
          <>
            <GenreBarChart data={data.genreCounts} />
            <RatingHistogram data={data.ratingBuckets} />
            <MoviesByYearChart data={data.yearCounts} />
            <BudgetRevenueChart data={data.budgetRevenuePoints} />
          </>
        )}
      </div>
    </div>
  )
}
