interface EmployerData {
  id: number
  name: string
  sector: string
  openRoles: number
  topSkills: string[]
}

export function TopEmployersPanel({ employers }: { employers: EmployerData[] }) {
  const maxRoles = Math.max(...employers.map((e) => e.openRoles), 1)

  return (
    <div className="overflow-x-auto">
      <table className="min-w-[760px] w-full border-collapse text-left">
        <thead>
          <tr className="border-b" style={{ borderColor: 'var(--border)' }}>
            <th className="pb-3 text-[12.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Company</th>
            <th className="pb-3 text-[12.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Sector</th>
            <th className="pb-3 text-right text-[12.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Open roles</th>
            <th className="pb-3 pl-6 text-[12.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Skills needed</th>
          </tr>
        </thead>
        <tbody>
          {employers.map((employer, idx) => (
            <tr key={employer.id} className="border-b transition-colors hover:bg-[var(--row-hover)]" style={{ borderColor: 'var(--border)' }}>
              <td className="py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[12px] font-semibold" style={{ background: 'var(--fill)', color: 'var(--label-secondary)' }}>{idx + 1}</span>
                  <span className="text-[14.5px] font-medium " style={{ color: 'var(--label)' }}>{employer.name}</span>
                </div>
              </td>
              <td className="py-3.5 text-[14.5px]" style={{ color: 'var(--label-secondary)' }}>{employer.sector}</td>
              <td className="py-3.5">
                <div className="flex items-center justify-end gap-2">
                  <div className="h-1.5 w-20 overflow-hidden rounded-full" style={{ background: 'var(--fill-strong)' }}>
                    <div className="h-full rounded-full" style={{ width: `${Math.max(0, Math.min((employer.openRoles / maxRoles) * 100, 100))}%`, background: 'var(--indigo)' }} />
                  </div>
                  <span className="tnum w-6 text-right text-[14.5px] font-medium " style={{ color: 'var(--label)' }}>{employer.openRoles}</span>
                </div>
              </td>
              <td className="py-3.5 pl-6">
                <div className="flex flex-wrap gap-1.5">
                  {employer.topSkills.slice(0, 4).map((skill, i) => (
                    <span key={i} className="rounded-full px-2.5 py-0.5 text-[12px] font-medium" style={{ background: 'var(--fill)', color: 'var(--label-secondary)' }}>{skill}</span>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
