'use client'

import { TrendingUp, Minus } from 'lucide-react'
import { Sparkline } from '@/components/charts/Sparkline'
import { concentrations, getGapAnalysis } from '@/lib/curriculumData'

function suggestedCourseName(skill: string) {
  const overrides: Record<string, string> = {
    'Cloud infrastructure (AWS)': 'Cloud Infrastructure Fundamentals',
    'Docker & Kubernetes': 'Container Orchestration with Kubernetes',
    'CI/CD pipelines': 'Continuous Delivery & DevOps Practices',
    'Microservices': 'Microservices Architecture',
    'System monitoring': 'Site Reliability & Observability',
    'Cloud security': 'Cloud Security Fundamentals',
    'SIEM tools': 'Security Operations & SIEM',
    'Incident response': 'Incident Response & Threat Hunting',
    'Penetration testing': 'Applied Penetration Testing',
    'Data visualization': 'Data Visualization & Storytelling',
    'Cloud data platforms': 'Cloud Data Platforms',
  }
  return overrides[skill] ?? `${skill} — new elective`
}

export function CurriculumForecast() {
  const rows = concentrations
    .flatMap((c) => {
      const { gap } = getGapAnalysis(c)
      return gap.map((g) => ({ concentration: c.name, ...g }))
    })
    .sort((a, b) => b.demandPct - a.demandPct)
    .slice(0, 6)

  return (
    <div className="space-y-1">
      {rows.map((r, i) => (
        <div key={`${r.concentration}-${r.skill}`} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-[var(--surface-hover)] sm:grid-cols-[140px_1fr_90px_60px_auto]">
          <span className="hidden text-[13px] font-medium sm:block" style={{ color: 'var(--label-tertiary)' }}>{r.concentration}</span>
          <div className="min-w-0">
            <p className="truncate text-[14.5px] font-medium">{suggestedCourseName(r.skill)}</p>
            <p className="truncate text-[13px]" style={{ color: 'var(--label-tertiary)' }}>closes gap on <span style={{ color: 'var(--label-secondary)' }}>{r.skill}</span></p>
          </div>
          <div className="hidden w-[90px] sm:block">
            <Sparkline data={r.history} color={r.trend === 'rising' ? 'var(--orange)' : 'var(--label-tertiary)'} />
          </div>
          <span className="tnum hidden text-right text-[14.5px] font-semibold sm:block" style={{ color: 'var(--label-secondary)' }}>{r.demandPct}%</span>
          <span
            className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[12.5px] font-medium"
            style={{
              background: r.trend === 'rising' ? 'color-mix(in srgb, var(--orange) 15%, transparent)' : 'var(--surface-hover)',
              color: r.trend === 'rising' ? 'var(--orange)' : 'var(--label-tertiary)',
            }}
          >
            {r.trend === 'rising' ? <TrendingUp className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
            {r.trend === 'rising' ? 'Rising demand' : 'Stable'}
          </span>
          <span className="tnum col-start-1 text-[12.5px] sm:hidden" style={{ color: 'var(--label-tertiary)' }}>{i + 1}. {r.concentration} · {r.demandPct}% demand</span>
        </div>
      ))}
    </div>
  )
}
