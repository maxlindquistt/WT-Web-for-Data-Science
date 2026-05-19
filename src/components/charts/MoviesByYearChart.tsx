'use client'

import { Line } from 'react-chartjs-2'
import type { YearCount } from '@/lib/chartHelpers'
import ChartWrapper from './ChartWrapper'

export default function MoviesByYearChart({ data }: { data: YearCount[] }) {
  const chartData = {
    labels: data.map((d) => d.year),
    datasets: [
      {
        label: 'Releases',
        data: data.map((d) => d.count),
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99,102,241,0.15)',
        fill: true,
        tension: 0.3,
        pointRadius: 2,
        pointHoverRadius: 5,
      },
    ],
  }

  return (
    <ChartWrapper
      title="Releases per Year"
      description="Number of movies released each year"
    >
      <Line
        data={chartData}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (ctx) => ` ${(ctx.parsed.y ?? 0).toLocaleString()} releases`,
              },
            },
          },
          scales: {
            x: { ticks: { font: { size: 11 }, maxTicksLimit: 12 } },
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
