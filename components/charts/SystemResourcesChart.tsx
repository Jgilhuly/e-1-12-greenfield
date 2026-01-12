'use client'

import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { PerformanceMetric } from '@/lib/data'
import { formatDate } from '@/lib/utils'
import { ChartCard } from '../ChartCard'

interface SystemResourcesChartProps {
  data: PerformanceMetric[]
}

export const SystemResourcesChart: React.FC<SystemResourcesChartProps> = ({ data }) => {
  return (
    <ChartCard title="System Resources">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ECF0F1" />
          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            stroke="#5D6D7E"
            style={{ fontSize: '0.75rem' }}
          />
          <YAxis stroke="#5D6D7E" style={{ fontSize: '0.75rem' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #ECF0F1',
              borderRadius: '0.5rem',
            }}
            labelFormatter={formatDate}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="cpu_usage_pct"
            stroke="#0066CC"
            strokeWidth={2}
            name="CPU Usage (%)"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="memory_usage_pct"
            stroke="#27AE60"
            strokeWidth={2}
            name="Memory Usage (%)"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="uptime_pct"
            stroke="#3498DB"
            strokeWidth={2}
            name="Uptime (%)"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
