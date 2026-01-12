'use client'

import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { UserMetric } from '@/lib/data'
import { formatDate, formatNumber, formatPercentage } from '@/lib/utils'
import { ChartCard } from '../ChartCard'

interface SessionMetricsChartProps {
  data: UserMetric[]
}

export const SessionMetricsChart: React.FC<SessionMetricsChartProps> = ({ data }) => {
  return (
    <ChartCard title="Session Metrics">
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
            formatter={(value: number, name: string) => {
              if (name === 'bounce_rate') {
                return formatPercentage(value)
              }
              return formatNumber(value)
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="session_duration"
            stroke="#0066CC"
            strokeWidth={2}
            name="Session Duration (s)"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="page_views"
            stroke="#FF6600"
            strokeWidth={2}
            name="Page Views"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="bounce_rate"
            stroke="#E74C3C"
            strokeWidth={2}
            name="Bounce Rate (%)"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
