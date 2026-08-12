import { Check } from 'lucide-react'

interface Stage {
  role: string
  years: string
  addSkills: string[]
  reached: boolean
}

const stages: Stage[] = [
  { role: 'IT Support Specialist', years: '0–1 yr', addSkills: [], reached: true },
  { role: 'Software Developer', years: '1–3 yrs', addSkills: ['Python', 'SQL'], reached: true },
  { role: 'Software Engineer', years: '3–6 yrs', addSkills: ['System design', 'Cloud (AWS)'], reached: false },
  { role: 'Senior / Lead Engineer', years: '6+ yrs', addSkills: ['Architecture', 'Team leadership'], reached: false },
]

export function CareerPathway() {
  return (
    <div className="flex flex-col gap-0 sm:flex-row sm:items-start sm:gap-2">
      {stages.map((s, i) => (
        <div key={s.role} className="flex flex-1 sm:flex-col">
          <div className="flex flex-col items-center sm:w-full">
            <div className="flex w-full items-center">
              <div className="hidden h-px flex-1 sm:block" style={{ background: i === 0 ? 'transparent' : 'var(--border-strong)' }} />
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold"
                style={{
                  background: s.reached ? 'var(--indigo)' : 'var(--fill)',
                  color: s.reached ? '#fff' : 'var(--label-tertiary)',
                  border: s.reached ? 'none' : '1.5px solid var(--border-strong)',
                }}
              >
                {s.reached ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <div className="hidden h-px flex-1 sm:block" style={{ background: i === stages.length - 1 ? 'transparent' : 'var(--border-strong)' }} />
            </div>
          </div>
          <div className="mt-2 flex-1 rounded-lg p-3 sm:mt-3" style={{ background: s.reached ? 'color-mix(in srgb, var(--indigo) 8%, transparent)' : 'var(--fill)' }}>
            <p className="text-[14px] font-semibold">{s.role}</p>
            <p className="mt-0.5 text-[12px]" style={{ color: 'var(--label-tertiary)' }}>{s.years} experience</p>
            {s.addSkills.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {s.addSkills.map((sk) => (
                  <span key={sk} className="rounded-full px-2 py-0.5 text-[11.5px]" style={{ background: 'var(--surface-solid)', color: 'var(--label-secondary)', border: '1px solid var(--border)' }}>+ {sk}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
