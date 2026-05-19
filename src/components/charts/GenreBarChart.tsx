'use client'

import { Bar } from 'react-chartjs-2'
import type { GenreCount } from '@/lib/chartHelpers'
import ChartWrapper from './ChartWrapper'

const COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316',
  '#eab308', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6',
  '#a855f7', '#d946ef', '#84cc16', '#10b981', '#0ea5e9',
]

export default function GenreBarChart({ data }: { data: GenreCount[] }) {
  const chartData = {
    labels: data.map((d) => d.genre),
    datasets: [
      {
        label: 'Movies',
        data: data.map((d) => d.count),
        backgroundColor: COLORS.slice(0, data.length),
        borderRadius: 4,
      },
    ],
  }

  return (
    <ChartWrapper
      title="Movies by Genre"
      description={`Top ${data.length} genres by number of films`}
    >
      <Bar
        data={chartData}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (ctx) => ` ${(ctx.parsed.y ?? 0).toLocaleString()} movies`,
              },
            },
          },
          scales: {
            x: { ticks: { font: { size: 11 } } },
            y: {
              beginAtZero: true,
              ticks: {
                callback: (v) => v.toLocaleString(),
              },
            },
          },
        }}
      />
    </ChartWrapper>
  )
}
