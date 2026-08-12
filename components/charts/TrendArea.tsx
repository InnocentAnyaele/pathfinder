'use client'

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts'

interface TrendPoint {
  label: string
  value: number
}

function TrendTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="glass-strong rounded-lg px-3 py-2 text-[13.5px] shadow-xl">
      <p className="font-medium " style={{ color: 'var(--label)' }}>{label}</p>
      <p className="mt-0.5" style={{ color: 'var(--label-secondary)' }}>{payload[0].value.toLocaleString()} postings</p>
    </div>
  )
}

export function TrendArea({ data, height = 220, color = 'var(--indigo)' }: { data: TrendPoint[]; height?: number; color?: string }) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 8, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.5} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--fill)" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: 'var(--label-tertiary)', fontSize: 13 }} />
          <YAxis hide domain={['dataMin - 500', 'dataMax + 500']} />
          <Tooltip content={<TrendTooltip />} cursor={{ stroke: 'var(--border-strong)', strokeWidth: 1 }} />
          <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2.5} fill="url(#trend-fill)" isAnimationActive={false} dot={false} activeDot={{ r: 5, fill: color, stroke: 'var(--surface-solid)', strokeWidth: 2 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
