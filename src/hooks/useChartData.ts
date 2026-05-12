import useSWR from 'swr'
import type { ChartData } from '@/lib/chartHelpers'

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error('Failed to fetch chart data')
    return res.json() as Promise<ChartData>
  })

/**
 * Fetches pre-aggregated chart data from the cached /api/chart-data endpoint.
 * SWR revalidates every hour (matching the server-side cache duration).
 */
export function useChartData() {
  const { data, error, isLoading } = useSWR<ChartData>('/api/chart-data', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 3600 * 1000, // 1 hour — match server cache
  })

  return {
    data,
    isLoading,
    error: error as Error | undefined,
  }
}
