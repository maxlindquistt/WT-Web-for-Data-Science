export default function ChartSkeleton() {
  return (
    <div className="animate-pulse space-y-3" role="status" aria-label="Loading chart">
      <div className="h-4 w-1/3 bg-gray-200 dark:bg-gray-700 rounded" />
      <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-lg" />
    </div>
  )
}
