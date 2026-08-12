'use client'

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts'

interface RadarSeries {
  key: string
  color: string
}

export function SkillRadar({
  data,
  series,
  height = 300,
}: {
  data: Record<string, string | number>[]
  series: RadarSeries[]
  height?: number
}) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid stroke="var(--border)" />
          <PolarAngleAxis dataKey="axis" tick={{ fill: 'var(--label-secondary)', fontSize: 13.5 }} />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
          {series.map((s) => (
            <Radar key={s.key} dataKey={s.key} stroke={s.color} fill={s.color} fillOpacity={0.28} strokeWidth={2} isAnimationActive={false} />
          ))}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
