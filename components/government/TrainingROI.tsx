interface Program {
  name: string
  funder: string
  budgetUSD: number
  graduates: number
  employmentRate: number
  status: 'Available' | 'Pending'
}

const programs: Program[] = [
  { name: 'Digital Skills for Youth', funder: 'World Bank', budgetUSD: 4200000, graduates: 3100, employmentRate: 71, status: 'Available' },
  { name: 'TVET Modernisation Project', funder: 'GIZ', budgetUSD: 2800000, graduates: 1850, employmentRate: 64, status: 'Available' },
  { name: 'Women in ICT Bootcamp', funder: 'UNDP', budgetUSD: 900000, graduates: 620, employmentRate: 68, status: 'Available' },
  { name: 'Rural Connectivity & Skills', funder: 'African Development Bank', budgetUSD: 1600000, graduates: 940, employmentRate: 0, status: 'Pending' },
]

export function TrainingROI() {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-[820px] w-full border-collapse text-left">
        <thead>
          <tr className="border-b" style={{ borderColor: 'var(--border)' }}>
            <th className="pb-3 text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Program</th>
            <th className="pb-3 text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Funder</th>
            <th className="pb-3 text-right text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Budget</th>
            <th className="pb-3 text-right text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Graduates</th>
            <th className="pb-3 text-right text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Employed</th>
            <th className="pb-3 text-right text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'var(--label-tertiary)' }}>Cost / graduate hired</th>
          </tr>
        </thead>
        <tbody>
          {programs.map((p) => {
            const hired = Math.round(p.graduates * (p.employmentRate / 100))
            const costPerHire = hired > 0 ? Math.round(p.budgetUSD / hired) : null
            return (
              <tr key={p.name} className="border-b transition-colors hover:bg-[var(--row-hover)]" style={{ borderColor: 'var(--border)' }}>
                <td className="py-3.5 text-[14px] font-medium">{p.name}</td>
                <td className="py-3.5 text-[13.5px]" style={{ color: 'var(--label-secondary)' }}>{p.funder}</td>
                <td className="tnum py-3.5 text-right text-[13.5px]" style={{ color: 'var(--label-secondary)' }}>${(p.budgetUSD / 1e6).toFixed(1)}M</td>
                <td className="tnum py-3.5 text-right text-[13.5px]" style={{ color: 'var(--label-secondary)' }}>{p.graduates.toLocaleString()}</td>
                <td className="py-3.5 text-right">
                  {p.status === 'Pending' ? (
                    <span className="rounded-full px-2 py-0.5 text-[11.5px] font-medium" style={{ background: 'var(--fill)', color: 'var(--label-tertiary)' }}>Not yet collected</span>
                  ) : (
                    <span className="tnum text-[13.5px] font-medium">{p.employmentRate}%</span>
                  )}
                </td>
                <td className="tnum py-3.5 text-right text-[13.5px] font-medium">{costPerHire ? `$${costPerHire.toLocaleString()}` : '—'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
