'use client'

import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { PerformanceMetric } from '@/lib/data'
import { formatDate } from '@/lib/utils'
import { ChartCard } from '../ChartCard'

interface PerformanceChartProps {
  data: PerformanceMetric[]
}

export const PerformanceChart: React.FC<PerformanceChartProps> = ({ data }) => {
  return (
    <ChartCard title="Performance Metrics">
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
            dataKey="response_time_ms"
            stroke="#0066CC"
            strokeWidth={2}
            name="Response Time (ms)"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="throughput_req_per_sec"
            stroke="#FF6600"
            strokeWidth={2}
            name="Throughput (req/s)"
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="error_rate_pct"
            stroke="#E74C3C"
            strokeWidth={2}
            name="Error Rate (%)"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
