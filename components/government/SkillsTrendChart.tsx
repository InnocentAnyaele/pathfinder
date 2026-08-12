'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts'

const data = [
  { year: '2021', 'Cloud infrastructure': 34, 'Cybersecurity': 41, 'Data analysis': 52, 'Digital marketing': 38 },
  { year: '2022', 'Cloud infrastructure': 45, 'Cybersecurity': 47, 'Data analysis': 57, 'Digital marketing': 40 },
  { year: '2023', 'Cloud infrastructure': 58, 'Cybersecurity': 53, 'Data analysis': 61, 'Digital marketing': 41 },
  { year: '2024', 'Cloud infrastructure': 78, 'Cybersecurity': 64, 'Data analysis': 66, 'Digital marketing': 45 },
]

const series = [
  { key: 'Cloud infrastructure', color: 'var(--indigo)' },
  { key: 'Cybersecurity', color: 'var(--pink)' },
  { key: 'Data analysis', color: 'var(--teal)' },
  { key: 'Digital marketing', color: 'var(--label-tertiary)' },
]

function TrendTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string; color: string }[]; label?: string }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="glass-strong rounded-lg px-3 py-2 text-[13px] shadow-xl">
      <p className="mb-1 font-medium">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}%</p>
      ))}
    </div>
  )
}

export function SkillsTrendChart() {
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[12.5px]" style={{ color: 'var(--label-secondary)' }}>
        {series.map((s) => (
          <span key={s.key} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: s.color }} />{s.key}</span>
        ))}
      </div>
      <div style={{ width: '100%', height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 12, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis dataKey="year" tickLine={false} axisLine={false} tick={{ fill: 'var(--label-tertiary)', fontSize: 13 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: 'var(--label-tertiary)', fontSize: 13 }} width={34} />
            <Tooltip content={<TrendTooltip />} />
            {series.map((s) => (
              <Line key={s.key} type="monotone" dataKey={s.key} stroke={s.color} strokeWidth={2.5} dot={{ r: 3, fill: s.color, strokeWidth: 0 }} isAnimationActive={false} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
