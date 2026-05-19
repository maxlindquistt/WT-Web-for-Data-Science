'use client'

import { Scatter } from 'react-chartjs-2'
import type { BudgetRevenuePoint } from '@/lib/chartHelpers'
import ChartWrapper from './ChartWrapper'

export default function BudgetRevenueChart({ data }: { data: BudgetRevenuePoint[] }) {
  const chartData = {
    datasets: [
      {
        label: 'Movies',
        data,
        backgroundColor: 'rgba(99,102,241,0.5)',
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  }

  return (
    <ChartWrapper
      title="Budget vs Revenue"
      description={`${data.length} movies with financial data (values in $M)`}
    >
      <Scatter
        data={chartData}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (ctx) => {
                  const point = ctx.raw as BudgetRevenuePoint
                  return [
                    point.label,
                    `Budget: $${point.x}M`,
                    `Revenue: $${point.y}M`,
                  ]
                },
              },
            },
          },
          scales: {
            x: {
              type: 'logarithmic',
              title: { display: true, text: 'Budget ($M)' },
              ticks: { font: { size: 10 } },
            },
            y: {
              type: 'logarithmic',
              title: { display: true, text: 'Revenue ($M)' },
              ticks: { font: { size: 10 } },
            },
          },
        }}
      />
    </ChartWrapper>
  )
}
