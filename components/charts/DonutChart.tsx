'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

interface Slice {
  name: string
  value: number
  color: string
}

function DonutTooltip({ active, payload }: { active?: boolean; payload?: { payload: Slice }[] }) {
  if (!active || !payload || !payload.length) return null
  const d = payload[0].payload
  return (
    <div className="glass-strong rounded-lg px-3 py-2 text-[13.5px] shadow-xl">
      <p className="font-medium " style={{ color: 'var(--label)' }}>{d.name}</p>
      <p className="mt-0.5" style={{ color: 'var(--label-secondary)' }}>{d.value}%</p>
    </div>
  )
}

export function DonutChart({ data, height = 240, centerLabel, centerValue }: { data: Slice[]; height?: number; centerLabel?: string; centerValue?: string }) {
  return (
    <div className="relative" style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="92%" paddingAngle={3} strokeWidth={0} isAnimationActive={false}>
            {data.map((d, i) => (
              <Cell key={i} fill={d.color} />
            ))}
          </Pie>
          <Tooltip content={<DonutTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      {(centerLabel || centerValue) && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          {centerValue && <span className="text-2xl font-semibold tabular-nums " style={{ color: 'var(--label)' }}>{centerValue}</span>}
          {centerLabel && <span className="mt-0.5 text-[12.5px] uppercase tracking-wide" style={{ color: 'var(--label-tertiary)' }}>{centerLabel}</span>}
        </div>
      )}
    </div>
  )
}
