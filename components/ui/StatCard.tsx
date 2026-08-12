'use client'

import type { LucideIcon } from 'lucide-react'
import { Sparkline } from '@/components/charts/Sparkline'
import { useCountUp } from '@/lib/useCountUp'

interface StatCardProps {
  label: string
  value: number
  suffix?: string
  decimals?: number
  description?: string
  icon?: LucideIcon
  color?: string
  trend?: number[]
  deltaLabel?: string
}

export function StatCard({ label, value, suffix = '', decimals = 0, description, icon: Icon, color = 'var(--indigo)', trend, deltaLabel }: StatCardProps) {
  const animated = useCountUp(value)

  return (
    <div className="glass group relative overflow-hidden rounded-2xl p-5 transition-colors hover:bg-[var(--surface-hover)]">
      <div className="absolute -right-6 -top-10 h-28 w-28 rounded-full opacity-[0.12] blur-2xl transition-opacity group-hover:opacity-20" style={{ background: color }} />
      <div className="relative flex items-start justify-between gap-2">
        <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em]" style={{ color: 'var(--label-tertiary)' }}>{label}</p>
        {Icon && (
          <div className="shrink-0 rounded-lg p-1.5" style={{ background: `color-mix(in srgb, ${color} 16%, transparent)` }}>
            <Icon className="h-3.5 w-3.5" style={{ color }} />
          </div>
        )}
      </div>

      <div className="relative mt-2 flex items-baseline gap-1">
        <span className="tnum text-[2.35rem] font-semibold tracking-tight " style={{ color: 'var(--label)' }}>
          {animated.toFixed(decimals)}
        </span>
        <span className="text-sm font-medium" style={{ color: 'var(--label-secondary)' }}>{suffix}</span>
      </div>

      {trend && (
        <div className="relative mt-1 -mb-1">
          <Sparkline data={trend} color={color} />
        </div>
      )}

      {(description || deltaLabel) && (
        <p className="relative mt-2 text-[13.5px] leading-relaxed" style={{ color: 'var(--label-tertiary)' }}>
          {deltaLabel && <span className="mr-1.5 font-medium" style={{ color: 'var(--green)' }}>{deltaLabel}</span>}
          {description}
        </p>
      )}
    </div>
  )
}
