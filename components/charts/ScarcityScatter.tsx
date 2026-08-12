'use client'

import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, ReferenceLine, ResponsiveContainer, Cell, Tooltip } from 'recharts'

interface ScarcityPoint {
  skill: string
  supply: number
  demand: number
}

function ScarcityTooltip({ active, payload }: { active?: boolean; payload?: { payload: ScarcityPoint }[] }) {
  if (!active || !payload || !payload.length) return null
  const d = payload[0].payload
  const gap = d.demand - d.supply
  return (
    <div className="glass-strong rounded-lg px-3 py-2 text-[13.5px] shadow-xl">
      <p className="font-medium " style={{ color: 'var(--label)' }}>{d.skill}</p>
      <p className="mt-0.5" style={{ color: 'var(--label-secondary)' }}>Supply {d.supply} · Demand {d.demand}</p>
      <p className="mt-0.5 font-medium" style={{ color: gap > 15 ? 'var(--red)' : gap > 0 ? 'var(--orange)' : 'var(--green)' }}>
        {gap > 15 ? 'Critically scarce' : gap > 0 ? 'Moderately scarce' : 'Well supplied'}
      </p>
    </div>
  )
}

export function ScarcityScatter({ data, height = 320 }: { data: ScarcityPoint[]; height?: number }) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 10, right: 24, bottom: 10, left: 0 }}>
          <XAxis
            type="number"
            dataKey="supply"
            name="Supply"
            domain={[0, 100]}
            tick={{ fill: 'var(--label-tertiary)', fontSize: 13 }}
            tickLine={false}
            axisLine={{ stroke: 'var(--border)' }}
            label={{ value: 'Supply →', position: 'insideBottomRight', fill: 'var(--label-tertiary)', fontSize: 13, offset: -4 }}
          />
          <YAxis
            type="number"
            dataKey="demand"
            name="Demand"
            domain={[0, 100]}
            tick={{ fill: 'var(--label-tertiary)', fontSize: 13 }}
            tickLine={false}
            axisLine={{ stroke: 'var(--border)' }}
            label={{ value: 'Demand →', angle: -90, position: 'insideTopLeft', fill: 'var(--label-tertiary)', fontSize: 13 }}
          />
          <ZAxis range={[160, 160]} />
          <ReferenceLine segment={[{ x: 0, y: 0 }, { x: 100, y: 100 }]} stroke="var(--border-strong)" strokeDasharray="4 4" />
          <Tooltip cursor={{ strokeDasharray: '3 3', stroke: 'var(--border-strong)' }} content={<ScarcityTooltip />} />
          <Scatter data={data} isAnimationActive={false}>
            {data.map((d, i) => {
              const gap = d.demand - d.supply
              const color = gap > 15 ? 'var(--red)' : gap > 0 ? 'var(--orange)' : 'var(--green)'
              return <Cell key={i} fill={color} stroke="rgba(0,0,0,0.4)" strokeWidth={1} />
            })}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  )
}
