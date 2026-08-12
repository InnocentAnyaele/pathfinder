'use client'

import { useState } from 'react'
import { GraduationCap } from 'lucide-react'
import { degreeName, concentrations, getGapAnalysis, type Concentration } from '@/lib/curriculumData'
import { TaxonomyGraph } from '@/components/institution/TaxonomyGraph'

function matchColor(pct: number) {
  if (pct >= 75) return 'var(--green)'
  if (pct >= 55) return 'var(--indigo)'
  if (pct >= 35) return 'var(--orange)'
  return 'var(--red)'
}

function TreeConnector({ count, activeIndex }: { count: number; activeIndex: number }) {
  const slotW = 100 / count
  const points = Array.from({ length: count }, (_, i) => slotW * i + slotW / 2)
  return (
    <svg viewBox="0 0 100 26" preserveAspectRatio="none" className="h-[26px] w-full" aria-hidden="true">
      <line x1="50" y1="0" x2="50" y2="8" stroke="var(--border-strong)" strokeWidth="0.6" />
      {points.map((x, i) => (
        <path
          key={i}
          d={`M 50 8 L ${x} 8 L ${x} 26`}
          fill="none"
          stroke={i === activeIndex ? 'var(--indigo)' : 'var(--border-strong)'}
          strokeWidth={i === activeIndex ? 0.9 : 0.6}
        />
      ))}
    </svg>
  )
}

export function SkillsGapExplorer() {
  const [selectedId, setSelectedId] = useState(concentrations[0].id)

  const activeIndex = concentrations.findIndex((c) => c.id === selectedId)
  const selected: Concentration = concentrations[activeIndex]
  const { matched, gap, matchPct } = getGapAnalysis(selected)
  const chipClass = 'inline-flex max-w-full items-center rounded-full px-2.5 py-1 text-[12.5px] leading-snug [overflow-wrap:anywhere]'

  return (
    <div className="space-y-0">
      {/* Degree root */}
      <div className="flex flex-col items-center">
        <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-medium">
          <GraduationCap className="h-4 w-4" style={{ color: 'var(--indigo)' }} />
          {degreeName}
        </div>
        <TreeConnector count={concentrations.length} activeIndex={activeIndex} />
      </div>

      {/* Concentration nodes */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {concentrations.map((c) => {
          const g = getGapAnalysis(c)
          const isActive = c.id === selectedId
          return (
            <button
              key={c.id}
              onClick={() => setSelectedId(c.id)}
              className="glass rounded-2xl p-4 text-left transition-all"
              style={{
                borderColor: isActive ? 'var(--indigo)' : 'var(--border)',
                boxShadow: isActive ? '0 0 0 1px var(--indigo), var(--shadow)' : 'var(--shadow)',
              }}
            >
              <p className="text-[15px] font-semibold" style={{ color: isActive ? 'var(--indigo)' : 'var(--label)' }}>{c.name}</p>
              <div className="mt-2.5 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: 'var(--border)' }}>
                  <div className="h-full rounded-full" style={{ width: `${g.matchPct}%`, background: matchColor(g.matchPct) }} />
                </div>
                <span className="tnum text-[14px] font-semibold" style={{ color: matchColor(g.matchPct) }}>{g.matchPct}%</span>
              </div>
              <p className="mt-1.5 text-[13px]" style={{ color: 'var(--label-tertiary)' }}>skills match to {c.occupation.name}</p>
            </button>
          )
        })}
      </div>

      {/* Node graph */}
      <div className="glass rounded-2xl p-5">
        <TaxonomyGraph concentration={selected} />
      </div>

      {/* Insights */}
      <div className="glass mt-4 rounded-2xl p-6">
        <p className="mb-4 text-[14px] font-semibold uppercase tracking-wide" style={{ color: 'var(--label-tertiary)' }}>Analysis & insights</p>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(300px,1fr)_minmax(360px,0.95fr)]">
          <div className="flex min-w-0 items-center gap-4">
            <div className="relative h-20 w-20 shrink-0">
              <svg width="80" height="80" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="40" cy="40" r="34" fill="none" stroke="var(--border)" strokeWidth="8" />
                <circle cx="40" cy="40" r="34" fill="none" stroke={matchColor(matchPct)} strokeWidth="8" strokeDasharray={2 * Math.PI * 34} strokeDashoffset={2 * Math.PI * 34 * (1 - matchPct / 100)} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="tnum text-[20px] font-semibold">{matchPct}%</span>
              </div>
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-medium">{selected.name}</p>
              <p className="mt-1 text-[13.5px] leading-relaxed" style={{ color: 'var(--label-secondary)' }}>
                {matched.length} of {selected.occupation.requiredSkills.length} skills employers ask for {selected.occupation.name.toLowerCase()} roles are covered by this concentration&rsquo;s {selected.courses.length} courses.
              </p>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
            <div className="min-w-0">
              <p className="mb-2 text-[13px] font-medium" style={{ color: 'var(--green)' }}>Covered ({matched.length})</p>
              <div className="flex flex-wrap gap-1.5">
                {matched.map((m) => (
                  <span key={m.skill} className={chipClass} style={{ background: 'color-mix(in srgb, var(--green) 15%, transparent)', color: 'var(--green)' }}>{m.skill}</span>
                ))}
              </div>
            </div>
            <div className="min-w-0">
              <p className="mb-2 text-[13px] font-medium" style={{ color: 'var(--orange)' }}>Gap — not taught ({gap.length})</p>
              <div className="flex flex-wrap gap-1.5">
                {gap.length === 0 && <span className="text-[13px]" style={{ color: 'var(--label-tertiary)' }}>No gaps — full coverage.</span>}
                {gap.map((g) => (
                  <span key={g.skill} className={chipClass} style={{ background: 'color-mix(in srgb, var(--orange) 15%, transparent)', color: 'var(--orange)' }}>{g.skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
