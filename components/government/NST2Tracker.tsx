interface Target {
  metric: string
  current: number
  target: number
  unit: string
  status: 'On track' | 'At risk' | 'Off track'
}

const targets: Target[] = [
  { metric: 'ICT-skilled workforce', current: 31200, target: 50000, unit: '', status: 'On track' },
  { metric: 'Jobs created in priority sectors', current: 142800, target: 214000, unit: '', status: 'On track' },
  { metric: 'Youth enrolled in TVET programs', current: 41, target: 60, unit: '%', status: 'At risk' },
  { metric: 'National digital literacy rate', current: 68, target: 100, unit: '%', status: 'At risk' },
]

const statusColor: Record<Target['status'], string> = {
  'On track': 'var(--green)',
  'At risk': 'var(--orange)',
  'Off track': 'var(--red)',
}

export function NST2Tracker() {
  return (
    <div className="space-y-4">
      {targets.map((t) => {
        const pct = Math.min(100, Math.round((t.current / t.target) * 100))
        const color = statusColor[t.status]
        return (
          <div key={t.metric}>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="text-[14.5px] font-medium">{t.metric}</span>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium" style={{ color }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
                {t.status}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ background: 'var(--border)' }}>
                <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
              </div>
              <span className="tnum w-28 shrink-0 text-right text-[13px]" style={{ color: 'var(--label-tertiary)' }}>
                {t.current.toLocaleString()}{t.unit} / {t.target.toLocaleString()}{t.unit}
              </span>
            </div>
          </div>
        )
      })}
      <p className="pt-1 text-[13px]" style={{ color: 'var(--label-tertiary)' }}>Against NST-2 (National Strategy for Transformation, phase 2) workforce targets.</p>
    </div>
  )
}
