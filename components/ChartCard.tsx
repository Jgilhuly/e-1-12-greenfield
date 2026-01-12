import React from 'react'
import { cn } from '@/lib/utils'

interface ChartCardProps {
  title: string
  children: React.ReactNode
  className?: string
}

export const ChartCard: React.FC<ChartCardProps> = ({ title, children, className }) => {
  return (
    <div
      className={cn(
        'bg-white dark:bg-[#252836] rounded-card p-6 shadow-card border border-neutral-light dark:border-[#3A3F4B]',
        className
      )}
    >
      <h3 className="text-h3 font-semibold text-neutral-charcoal dark:text-[#E4E6EB] mb-4">
        {title}
      </h3>
      {children}
    </div>
  )
}
