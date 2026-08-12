'use client'

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts'

interface SectorDatum {
  name: string
  supply: number
  demand: number
}

function SDTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; dataKey: string }[]; label?: string }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="glass-strong rounded-lg px-3 py-2 text-[13.5px] shadow-xl">
      <p className="mb-1 font-medium " style={{ color: 'var(--label)' }}>{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.dataKey === 'supply' ? 'var(--teal)' : 'var(--pink)' }}>
          {p.dataKey === 'supply' ? 'Supply' : 'Demand'}: {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  )
}

export function SupplyDemandBars({ data, height }: { data: SectorDatum[]; height?: number }) {
  const h = height ?? data.length * 78 + 20
  return (
    <div style={{ width: '100%', height: h }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 24, bottom: 0, left: 0 }} barCategoryGap={22} barGap={4}>
          <CartesianGrid horizontal={false} stroke="var(--fill)" />
          <XAxis type="number" tickLine={false} axisLine={false} tick={{ fill: 'var(--label-tertiary)', fontSize: 14 }} />
          <YAxis type="category" dataKey="name" width={190} tickLine={false} axisLine={false} tick={{ fill: 'var(--label-secondary)', fontSize: 14 }} />
          <Tooltip cursor={{ fill: 'var(--row-hover)' }} content={<SDTooltip />} />
          <Bar dataKey="supply" fill="var(--teal)" radius={[6, 6, 6, 6]} isAnimationActive={false} />
          <Bar dataKey="demand" fill="var(--pink)" radius={[6, 6, 6, 6]} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
