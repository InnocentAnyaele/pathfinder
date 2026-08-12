interface ProgramOutcome {
  id: string
  name: string
  employmentRate: number
  relevantRoleRate: number
  alignmentScore: number
}

export function GraduateOutcomesTable({ programs }: { programs: ProgramOutcome[] }) {
  const getStatus = (score: number) => {
    if (score >= 75) return { label: 'Strong', color: 'var(--green)' }
    if (score >= 60) return { label: 'Good', color: 'var(--indigo)' }
    if (score >= 40) return { label: 'At risk', color: 'var(--orange)' }
    return { label: 'Critical', color: 'var(--red)' }
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-[680px] w-full border-collapse text-left">
        <thead>
          <tr className="border-b" style={{ borderColor: 'var(--border)' }}>
            <th className="pb-3 text-[12.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Program</th>
            <th className="pb-3 text-right text-[12.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Employed</th>
            <th className="pb-3 text-right text-[12.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Relevant role</th>
            <th className="pb-3 text-right text-[12.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {programs.map((program) => {
            const status = getStatus(program.alignmentScore)
            const employed = Math.max(0, Math.min(program.employmentRate, 100))
            const relevant = Math.max(0, Math.min(program.relevantRoleRate, 100))
            return (
              <tr key={program.id} className="border-b transition-colors hover:bg-[var(--row-hover)]" style={{ borderColor: 'var(--border)' }}>
                <td className="py-3.5 text-[14.5px] font-medium " style={{ color: 'var(--label)' }}>{program.name}</td>
                <td className="py-3.5">
                  <div className="flex items-center justify-end gap-2">
                    <div className="h-1.5 w-20 overflow-hidden rounded-full" style={{ background: 'var(--fill-strong)' }}>
                      <div className="h-full rounded-full" style={{ width: `${employed}%`, background: 'var(--blue)' }} />
                    </div>
                    <span className="tnum w-10 text-right text-[14.5px]" style={{ color: 'var(--label-secondary)' }}>{employed.toFixed(0)}%</span>
                  </div>
                </td>
                <td className="py-3.5">
                  <div className="flex items-center justify-end gap-2">
                    <div className="h-1.5 w-20 overflow-hidden rounded-full" style={{ background: 'var(--fill-strong)' }}>
                      <div className="h-full rounded-full" style={{ width: `${relevant}%`, background: 'var(--purple)' }} />
                    </div>
                    <span className="tnum w-10 text-right text-[14.5px]" style={{ color: 'var(--label-secondary)' }}>{relevant.toFixed(0)}%</span>
                  </div>
                </td>
                <td className="py-3.5 text-right">
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium" style={{ color: status.color }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: status.color }} />
                    {status.label}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
