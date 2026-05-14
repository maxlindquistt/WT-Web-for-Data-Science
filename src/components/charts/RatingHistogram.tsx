'use client'

import { Bar } from 'react-chartjs-2'
import type { RatingBucket } from '@/lib/chartHelpers'
import ChartWrapper from './ChartWrapper'

export default function RatingHistogram({ data }: { data: RatingBucket[] }) {
  const chartData = {
    labels: data.map((d) => d.label),
    datasets: [
      {
        label: 'Movies',
        data: data.map((d) => d.count),
        backgroundColor: '#6366f1',
        // No gap between bars — histogram style
        barPercentage: 1,
        categoryPercentage: 1,
      },
    ],
  }

  return (
    <ChartWrapper
      title="Vote Average Distribution"
      description="How movies are spread across the 0–10 rating scale"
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
                title: (items) => `Rating ${items[0].label}`,
                label: (ctx) => ` ${(ctx.parsed.y ?? 0).toLocaleString()} movies`,
              },
            },
          },
          scales: {
            x: { ticks: { font: { size: 10 }, maxRotation: 45 } },
            y: {
              beginAtZero: true,
              ticks: { callback: (v) => v.toLocaleString() },
            },
          },
        }}
      />
    </ChartWrapper>
  )
}
