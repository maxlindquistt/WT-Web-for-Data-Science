'use client'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

// Register all chart components once at module load time
ChartJS.register(
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

/**
 * Wrap any Chart.js child in a bounded container.
 * Chart.js requires an explicit height on the parent element.
 */
export default function ChartWrapper({
  children,
  title,
  description,
}: {
  children: React.ReactNode
  title: string
  description?: string
}) {
  const descId = `chart-desc-${title.toLowerCase().replace(/\s+/g, '-')}`

  return (
    <section
      className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm"
      aria-labelledby={descId}
    >
      <h2
        id={descId}
        className="text-base font-semibold text-gray-800 dark:text-gray-200 mb-4"
      >
        {title}
      </h2>
      {description && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{description}</p>
      )}
      <div className="h-64 relative">{children}</div>
    </section>
  )
}
