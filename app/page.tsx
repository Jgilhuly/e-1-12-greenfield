import React from 'react'
import { loadPerformanceMetrics, loadSalesData, loadUserMetrics } from '@/lib/data'
import { formatCurrency, formatNumber, formatPercentage } from '@/lib/utils'
import { MetricCard } from '@/components/MetricCard'
import { PerformanceChart } from '@/components/charts/PerformanceChart'
import { SystemResourcesChart } from '@/components/charts/SystemResourcesChart'
import { SalesChart } from '@/components/charts/SalesChart'
import { OrdersChart } from '@/components/charts/OrdersChart'
import { UserMetricsChart } from '@/components/charts/UserMetricsChart'
import { SessionMetricsChart } from '@/components/charts/SessionMetricsChart'

export default async function Dashboard() {
  const [performanceData, salesData, userMetrics] = await Promise.all([
    loadPerformanceMetrics(),
    loadSalesData(),
    loadUserMetrics(),
  ])

  // Calculate summary metrics
  const latestPerformance = performanceData[performanceData.length - 1]
  const latestSales = salesData[salesData.length - 1]
  const latestUsers = userMetrics[userMetrics.length - 1]

  const totalRevenue = salesData.reduce((sum, day) => sum + day.revenue, 0)
  const totalOrders = salesData.reduce((sum, day) => sum + day.orders, 0)
  const avgOrderValue = totalRevenue / totalOrders

  const avgResponseTime =
    performanceData.reduce((sum, day) => sum + day.response_time_ms, 0) /
    performanceData.length

  const avgUptime =
    performanceData.reduce((sum, day) => sum + day.uptime_pct, 0) /
    performanceData.length

  return (
    <div className="min-h-screen bg-[#ECF0F1] dark:bg-[#1A1D29] p-4 md:p-6 lg:p-8">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-h1 font-bold text-neutral-charcoal dark:text-[#E4E6EB] mb-2">
            Analytics Dashboard
          </h1>
          <p className="text-body text-neutral-slate dark:text-[#9CA3AF]">
            Performance, Sales, and User Metrics Overview
          </p>
        </header>

        {/* Summary Metrics */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard
            title="Total Revenue"
            value={formatCurrency(totalRevenue)}
            subtitle={`${totalOrders.toLocaleString()} orders`}
          />
          <MetricCard
            title="Average Order Value"
            value={formatCurrency(avgOrderValue)}
            subtitle={`${latestSales.customers.toLocaleString()} customers`}
          />
          <MetricCard
            title="Active Users"
            value={formatNumber(latestUsers.active_users)}
            subtitle={`${formatPercentage(latestUsers.bounce_rate)} bounce rate`}
          />
          <MetricCard
            title="System Uptime"
            value={formatPercentage(avgUptime)}
            subtitle={`${avgResponseTime.toFixed(1)}ms avg response time`}
          />
        </section>

        {/* Performance Metrics Section */}
        <section className="mb-8">
          <h2 className="text-h2 font-semibold text-neutral-charcoal dark:text-[#E4E6EB] mb-4">
            Performance Metrics
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PerformanceChart data={performanceData} />
            <SystemResourcesChart data={performanceData} />
          </div>
        </section>

        {/* Sales Metrics Section */}
        <section className="mb-8">
          <h2 className="text-h2 font-semibold text-neutral-charcoal dark:text-[#E4E6EB] mb-4">
            Sales Metrics
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SalesChart data={salesData} />
            <OrdersChart data={salesData} />
          </div>
        </section>

        {/* User Metrics Section */}
        <section className="mb-8">
          <h2 className="text-h2 font-semibold text-neutral-charcoal dark:text-[#E4E6EB] mb-4">
            User Metrics
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <UserMetricsChart data={userMetrics} />
            <SessionMetricsChart data={userMetrics} />
          </div>
        </section>
      </div>
    </div>
  )
}
