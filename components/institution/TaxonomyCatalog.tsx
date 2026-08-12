import { GraduationCap, Briefcase, BookOpen } from 'lucide-react'
import { degreeName, concentrations } from '@/lib/curriculumData'

export function TaxonomyCatalog() {
  const allOccupations = concentrations.map((c) => c.occupation)

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <div className="glass rounded-2xl p-6">
        <div className="mb-4 flex items-center gap-2">
          <GraduationCap className="h-4 w-4" style={{ color: 'var(--indigo)' }} />
          <div>
            <p className="text-[15px] font-semibold">{degreeName}</p>
            <p className="text-[12.5px]" style={{ color: 'var(--label-tertiary)' }}>{concentrations.length} concentrations · {concentrations.reduce((a, c) => a + c.courses.length, 0)} courses · {concentrations.reduce((a, c) => a + new Set(c.courses.flatMap((co) => co.skills)).size, 0)} skills taught</p>
          </div>
        </div>

        <div className="space-y-5">
          {concentrations.map((c) => (
            <div key={c.id} className="rounded-xl p-4" style={{ background: 'var(--fill)' }}>
              <p className="text-[14px] font-semibold" style={{ color: 'var(--indigo)' }}>{c.name}</p>
              <div className="mt-3 space-y-3 border-l pl-4" style={{ borderColor: 'var(--border-strong)' }}>
                {c.courses.map((course) => (
                  <div key={course.id}>
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--label-tertiary)' }} />
                      <p className="text-[13.5px] font-medium">{course.name}</p>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5 pl-5">
                      {course.skills.map((s) => (
                        <span key={s} className="rounded-full px-2 py-0.5 text-[12px]" style={{ background: 'var(--surface-solid)', color: 'var(--label-secondary)', border: '1px solid var(--border)' }}>{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="mb-4 flex items-center gap-2">
          <Briefcase className="h-4 w-4" style={{ color: 'var(--purple)' }} />
          <div>
            <p className="text-[15px] font-semibold">Linked occupations</p>
            <p className="text-[12.5px]" style={{ color: 'var(--label-tertiary)' }}>{allOccupations.length} occupations · {allOccupations.reduce((a, o) => a + o.requiredSkills.length, 0)} required skills tracked</p>
          </div>
        </div>

        <div className="space-y-5">
          {allOccupations.map((o) => (
            <div key={o.name} className="rounded-xl p-4" style={{ background: 'var(--fill)' }}>
              <p className="text-[14px] font-semibold" style={{ color: 'var(--purple)' }}>{o.name}</p>
              <p className="mt-0.5 text-[12px]" style={{ color: 'var(--label-tertiary)' }}>{o.requiredSkills.length} required skills, ranked by demand</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[...o.requiredSkills].sort((a, b) => b.demandPct - a.demandPct).map((r) => (
                  <span
                    key={r.skill}
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px]"
                    style={{ background: 'var(--surface-solid)', color: 'var(--label-secondary)', border: '1px solid var(--border)' }}
                  >
                    {r.skill}
                    <span className="tnum" style={{ color: 'var(--label-tertiary)' }}>{r.demandPct}%</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
