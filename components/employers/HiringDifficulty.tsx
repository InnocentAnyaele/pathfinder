interface RoleDifficulty {
  role: string
  index: number
  avgDaysToFill: number
}

const roles: RoleDifficulty[] = [
  { role: 'Cloud / DevOps Engineer', index: 88, avgDaysToFill: 61 },
  { role: 'Security Analyst', index: 74, avgDaysToFill: 52 },
  { role: 'Data Scientist', index: 66, avgDaysToFill: 47 },
  { role: 'Software Developer', index: 42, avgDaysToFill: 33 },
  { role: 'IT Support Specialist', index: 21, avgDaysToFill: 19 },
]

function level(index: number) {
  if (index >= 70) return { label: 'Very hard to fill', color: 'var(--red)' }
  if (index >= 45) return { label: 'Hard to fill', color: 'var(--orange)' }
  return { label: 'Manageable', color: 'var(--green)' }
}

export function HiringDifficulty() {
  return (
    <div className="space-y-3">
      {roles.map((r) => {
        const lv = level(r.index)
        return (
          <div key={r.role}>
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-[14px] font-medium">{r.role}</span>
              <span className="flex items-center gap-3">
                <span className="text-[12.5px]" style={{ color: 'var(--label-tertiary)' }}>~{r.avgDaysToFill} days to fill</span>
                <span className="rounded-full px-2 py-0.5 text-[11.5px] font-medium" style={{ background: `color-mix(in srgb, ${lv.color} 15%, transparent)`, color: lv.color }}>{lv.label}</span>
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ background: 'var(--border)' }}>
              <div className="h-full rounded-full" style={{ width: `${r.index}%`, background: lv.color }} />
            </div>
          </div>
        )
      })}
      <p className="pt-1 text-[12.5px]" style={{ color: 'var(--label-tertiary)' }}>Difficulty index derived from posting duration and skill-scarcity signals.</p>
    </div>
  )
}
