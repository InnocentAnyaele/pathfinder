'use client'

import type { ReactNode } from 'react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts'

interface BarDatum {
  name: string
  value: number
  color?: string
}

function GlassTooltip({ active, payload, unit }: { active?: boolean; payload?: { value: number; payload: BarDatum }[]; unit?: string }) {
  if (!active || !payload || !payload.length) return null
  const d = payload[0].payload
  return (
    <div className="glass-strong rounded-lg px-3 py-2 text-[13.5px] shadow-xl">
      <p className="font-medium " style={{ color: 'var(--label)' }}>{d.name}</p>
      <p className="mt-0.5 text-[--label-secondary]" style={{ color: 'var(--label-secondary)' }}>
        {d.value}{unit}
      </p>
    </div>
  )
}

export function HorizontalBarChart({
  data,
  defaultColor = 'var(--indigo)',
  unit = '',
  height,
  domainMax,
}: {
  data: BarDatum[]
  defaultColor?: string
  unit?: string
  height?: number
  domainMax?: number
}) {
  const h = height ?? data.length * 44 + 10

  return (
    <div style={{ width: '100%', height: h }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 28, bottom: 0, left: 0 }} barCategoryGap={14}>
          <XAxis type="number" hide domain={[0, domainMax ?? 'dataMax']} />
          <YAxis
            type="category"
            dataKey="name"
            width={168}
            tickLine={false}
            axisLine={false}
            tick={{ fill: 'var(--label-secondary)', fontSize: 14 }}
          />
          <Tooltip cursor={{ fill: 'var(--row-hover)' }} content={<GlassTooltip unit={unit} />} />
          <Bar dataKey="value" radius={[8, 8, 8, 8]} background={{ fill: 'var(--fill)', radius: 8 }} isAnimationActive={false} label={{ position: 'right', fill: 'var(--label)', fontSize: 14, fontWeight: 600, formatter: (v: ReactNode) => `${v}${unit}` }}>
            {data.map((d, i) => (
              <Cell key={i} fill={d.color ?? defaultColor} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
