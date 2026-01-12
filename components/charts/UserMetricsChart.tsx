'use client'

import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { UserMetric } from '@/lib/data'
import { formatDate, formatNumber } from '@/lib/utils'
import { ChartCard } from '../ChartCard'

interface UserMetricsChartProps {
  data: UserMetric[]
}

export const UserMetricsChart: React.FC<UserMetricsChartProps> = ({ data }) => {
  return (
    <ChartCard title="User Activity">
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
            formatter={(value: number) => formatNumber(value)}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="active_users"
            stroke="#0066CC"
            strokeWidth={2}
            name="Active Users"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="new_users"
            stroke="#FF6600"
            strokeWidth={2}
            name="New Users"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="returning_users"
            stroke="#27AE60"
            strokeWidth={2}
            name="Returning Users"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
