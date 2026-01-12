'use client'

import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { SalesData } from '@/lib/data'
import { formatDate } from '@/lib/utils'
import { ChartCard } from '../ChartCard'

interface OrdersChartProps {
  data: SalesData[]
}

export const OrdersChart: React.FC<OrdersChartProps> = ({ data }) => {
  return (
    <ChartCard title="Orders & Customers">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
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
          <Bar dataKey="orders" fill="#0066CC" name="Orders" />
          <Bar dataKey="customers" fill="#FF6600" name="Customers" />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
