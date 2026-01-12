import React from 'react'
import { cn } from '@/lib/utils'

interface MetricCardProps {
  title: string
  value: string | number
  subtitle?: string
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  className,
}) => {
  return (
    <div
      className={cn(
        'bg-white dark:bg-[#252836] rounded-card p-6 shadow-card border border-neutral-light dark:border-[#3A3F4B]',
        className
      )}
    >
      <p className="text-small font-semibold text-neutral-slate dark:text-[#9CA3AF] mb-2">
        {title}
      </p>
      <p className="text-h2 font-bold text-neutral-charcoal dark:text-[#E4E6EB] mb-1">
        {value}
      </p>
      {subtitle && (
        <p className="text-small text-neutral-slate dark:text-[#9CA3AF]">{subtitle}</p>
      )}
      {trend && (
        <div className="mt-2 flex items-center">
          <span
            className={cn(
              'text-small font-semibold',
              trend.isPositive ? 'text-status-success' : 'text-status-error'
            )}
          >
            {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
          </span>
          <span className="text-small text-neutral-slate dark:text-[#9CA3AF] ml-2">
            vs previous period
          </span>
        </div>
      )}
    </div>
  )
}
