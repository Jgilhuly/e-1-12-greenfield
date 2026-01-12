'use client'

import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { SalesData } from '@/lib/data'
import { formatDate, formatCurrency } from '@/lib/utils'
import { ChartCard } from '../ChartCard'

interface SalesChartProps {
  data: SalesData[]
}

export const SalesChart: React.FC<SalesChartProps> = ({ data }) => {
  return (
    <ChartCard title="Sales Revenue">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ECF0F1" />
          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            stroke="#5D6D7E"
            style={{ fontSize: '0.75rem' }}
          />
          <YAxis
            stroke="#5D6D7E"
            style={{ fontSize: '0.75rem' }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #ECF0F1',
              borderRadius: '0.5rem',
            }}
            labelFormatter={formatDate}
            formatter={(value: number) => formatCurrency(value)}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#0066CC"
            strokeWidth={2}
            name="Revenue"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
