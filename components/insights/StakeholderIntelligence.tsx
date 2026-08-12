'use client'

import {
  ArrowRight,
  BadgeDollarSign,
  Building2,
  Database,
  GitBranch,
  GraduationCap,
  MapPin,
  MessageSquareText,
  Radar,
  Route,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react'

const signalSources = [
  { label: 'Job postings', value: '38.4k', detail: 'active + removed demand signals', icon: Database, color: 'var(--indigo)' },
  { label: 'Profiles', value: '214k', detail: 'skills, titles, education paths', icon: Users, color: 'var(--blue)' },
  { label: 'Transitions', value: '18.7k', detail: 'where talent comes from and goes', icon: GitBranch, color: 'var(--teal)' },
  { label: 'Salary bands', value: '9 sectors', detail: 'role, seniority, geography', icon: BadgeDollarSign, color: 'var(--green)' },
  { label: 'Employer voice', value: '1.8k', detail: 'reviews and hiring friction signals', icon: MessageSquareText, color: 'var(--orange)' },
]

const programSignals = [
  { program: 'Software & Data Engineering', demand: 92, alignment: 82, outcome: 74, action: 'Add cloud + DevOps practicum' },
  { program: 'Cybersecurity', demand: 88, alignment: 63, outcome: 69, action: 'Build incident-response lab' },
  { program: 'Data Science', demand: 81, alignment: 71, outcome: 72, action: 'Expand ML deployment skills' },
  { program: 'Business & Finance', demand: 58, alignment: 71, outcome: 68, action: 'Layer analytics into finance courses' },
]

const policyPriorities = [
  { sector: 'ICT', gap: 2700, growth: 51, urgency: 96, regions: 'Kigali, Northern', intervention: 'Cloud, cybersecurity and software apprenticeships' },
  { sector: 'Construction', gap: 1100, growth: 34, urgency: 72, regions: 'Kigali, Eastern', intervention: 'Civil works supervisors and BIM training' },
  { sector: 'Health', gap: 200, growth: 18, urgency: 42, regions: 'Southern, Kigali', intervention: 'EHR and clinical operations upskilling' },
  { sector: 'Agribusiness', gap: -600, growth: 9, urgency: 28, regions: 'Eastern, Western', intervention: 'Redirect surplus into agri-logistics' },
]

const talentFlows = [
  { source: 'University of Rwanda', role: 'Software Engineer', flow: 82, salary: '$1.8k-$2.6k', friction: 'Low' },
  { source: 'Rwanda Polytechnic', role: 'Cloud Support', flow: 68, salary: '$1.3k-$1.9k', friction: 'Medium' },
  { source: 'CMU-Africa', role: 'Data Scientist', flow: 61, salary: '$2.4k-$3.6k', friction: 'High' },
  { source: 'Bootcamps', role: 'Junior Developer', flow: 44, salary: '$900-$1.4k', friction: 'Medium' },
]

const studentRoles = [
  { role: 'Software developer', fit: 78, growth: '+31%', salary: '$1.4k-$2.3k', missing: ['Docker', 'Git workflows'] },
  { role: 'Data analyst', fit: 71, growth: '+24%', salary: '$1.1k-$1.8k', missing: ['Power BI', 'ETL'] },
  { role: 'Cloud support', fit: 52, growth: '+48%', salary: '$1.3k-$2.0k', missing: ['AWS', 'Linux'] },
]

function SignalDot({ color }: { color: string }) {
  return <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: color }} />
}

export function WorkforceSignalLayer() {
  return (
    <section className="reveal glass p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.1em]" style={{ color: 'var(--label-tertiary)' }}>Workforce intelligence layer</p>
          <h2 className="mt-1 text-[18px] font-semibold">One normalized view of demand, supply, movement and outcomes</h2>
        </div>
        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-medium" style={{ background: 'var(--fill)', color: 'var(--label-secondary)' }}>
          <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--indigo)' }} />
          Decision-ready, not raw tables
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {signalSources.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="rounded-lg border p-3.5" style={{ borderColor: 'var(--border)', background: 'var(--fill)' }}>
              <div className="flex items-center justify-between gap-2">
                <Icon className="h-4 w-4" style={{ color: s.color }} />
                <span className="tnum text-[17px] font-semibold">{s.value}</span>
              </div>
              <p className="mt-2 text-[13.5px] font-medium">{s.label}</p>
              <p className="mt-0.5 text-[12.5px] leading-snug" style={{ color: 'var(--label-tertiary)' }}>{s.detail}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function InstitutionMarketMap() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {programSignals.map((p) => (
          <div key={p.program} className="rounded-lg border p-4" style={{ borderColor: 'var(--border)', background: 'var(--fill)' }}>
            <div className="flex items-start justify-between gap-3">
              <p className="text-[14px] font-semibold leading-snug">{p.program}</p>
              <GraduationCap className="h-4 w-4 shrink-0" style={{ color: 'var(--indigo)' }} />
            </div>
            <div className="mt-4 space-y-2.5">
              {[
                { label: 'Demand', value: p.demand, color: 'var(--pink)' },
                { label: 'Curriculum fit', value: p.alignment, color: 'var(--indigo)' },
                { label: 'Relevant outcomes', value: p.outcome, color: 'var(--green)' },
              ].map((m) => (
                <div key={m.label}>
                  <div className="mb-1 flex items-center justify-between gap-2 text-[12.5px]" style={{ color: 'var(--label-secondary)' }}>
                    <span>{m.label}</span>
                    <span className="tnum font-medium">{m.value}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full" style={{ background: 'var(--border)' }}>
                    <div className="h-full rounded-full" style={{ width: `${m.value}%`, background: m.color }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[12.5px] leading-snug" style={{ color: 'var(--label-tertiary)' }}>{p.action}</p>
          </div>
        ))}
      </div>
      <p className="text-[13px]" style={{ color: 'var(--label-tertiary)' }}>Use this view to prioritize curriculum changes where employer demand is high, curriculum coverage is thin, and graduate outcomes have room to move.</p>
    </div>
  )
}

export function GovernmentPriorityMap() {
  return (
    <div className="space-y-3">
      {policyPriorities.map((p, i) => (
        <div key={p.sector} className="grid grid-cols-1 gap-3 rounded-lg border p-4 md:grid-cols-[120px_1fr_180px]" style={{ borderColor: 'var(--border)', background: i === 0 ? 'color-mix(in srgb, var(--orange) 8%, var(--fill))' : 'var(--fill)' }}>
          <div>
            <div className="flex items-center gap-2">
              <SignalDot color={p.urgency > 80 ? 'var(--orange)' : p.urgency > 50 ? 'var(--indigo)' : 'var(--green)'} />
              <p className="text-[14.5px] font-semibold">{p.sector}</p>
            </div>
            <p className="tnum mt-1 text-[12.5px]" style={{ color: 'var(--label-tertiary)' }}>{p.gap > 0 ? `${p.gap.toLocaleString()} worker gap` : `${Math.abs(p.gap).toLocaleString()} surplus`}</p>
          </div>
          <div className="min-w-0">
            <div className="mb-2 flex items-center justify-between gap-3 text-[12.5px]" style={{ color: 'var(--label-secondary)' }}>
              <span className="inline-flex items-center gap-1.5"><TrendingUp className="h-3.5 w-3.5" /> Demand growth {p.growth}%</span>
              <span className="tnum font-medium">Priority {p.urgency}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full" style={{ background: 'var(--border)' }}>
              <div className="h-full rounded-full" style={{ width: `${p.urgency}%`, background: p.urgency > 80 ? 'var(--orange)' : 'var(--indigo)' }} />
            </div>
            <p className="mt-2 text-[13px]" style={{ color: 'var(--label-secondary)' }}>{p.intervention}</p>
          </div>
          <div className="flex items-start gap-2 text-[12.5px]" style={{ color: 'var(--label-tertiary)' }}>
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{p.regions}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export function EmployerTalentFlowMap() {
  return (
    <div className="space-y-4">
      {talentFlows.map((f) => (
        <div key={`${f.source}-${f.role}`} className="grid grid-cols-1 items-center gap-3 rounded-lg border p-3.5 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]" style={{ borderColor: 'var(--border)', background: 'var(--fill)' }}>
          <div className="min-w-0">
            <p className="truncate text-[14px] font-semibold">{f.source}</p>
            <p className="text-[12.5px]" style={{ color: 'var(--label-tertiary)' }}>talent source</p>
          </div>
          <div className="flex min-w-0 items-center gap-2 sm:min-w-[110px]">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: 'var(--border)' }}>
              <div className="h-full rounded-full" style={{ width: `${f.flow}%`, background: f.flow > 75 ? 'var(--green)' : f.flow > 55 ? 'var(--indigo)' : 'var(--orange)' }} />
            </div>
            <ArrowRight className="hidden h-4 w-4 shrink-0 sm:block" style={{ color: 'var(--label-tertiary)' }} />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[14px] font-semibold">{f.role}</p>
            <p className="text-[12.5px]" style={{ color: 'var(--label-tertiary)' }}>{f.salary} · {f.friction} friction</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function StudentOpportunityMap() {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {studentRoles.map((r) => (
        <div key={r.role} className="rounded-lg border p-4" style={{ borderColor: 'var(--border)', background: 'var(--fill)' }}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[14.5px] font-semibold">{r.role}</p>
              <p className="mt-0.5 text-[12.5px]" style={{ color: 'var(--label-tertiary)' }}>{r.salary} expected band</p>
            </div>
            <Route className="h-4 w-4 shrink-0" style={{ color: 'var(--indigo)' }} />
          </div>
          <div className="mt-4 flex items-end justify-between gap-3">
            <div>
              <p className="tnum text-[32px] font-semibold leading-none">{r.fit}%</p>
              <p className="mt-1 text-[12.5px]" style={{ color: 'var(--label-tertiary)' }}>current fit</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12.5px] font-medium" style={{ background: 'color-mix(in srgb, var(--green) 15%, transparent)', color: 'var(--green)' }}>
              <TrendingUp className="h-3.5 w-3.5" />
              {r.growth}
            </span>
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full" style={{ background: 'var(--border)' }}>
            <div className="h-full rounded-full" style={{ width: `${r.fit}%`, background: r.fit > 70 ? 'var(--green)' : 'var(--indigo)' }} />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {r.missing.map((s) => (
              <span key={s} className="rounded-full px-2 py-0.5 text-[12px]" style={{ background: 'color-mix(in srgb, var(--orange) 14%, transparent)', color: 'var(--orange)' }}>+ {s}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function DecisionLoop() {
  const steps = [
    { label: 'Normalize', detail: 'titles, occupations, skills, schools', icon: Database },
    { label: 'Compare', detail: 'supply, demand, salary, movement', icon: Radar },
    { label: 'Act', detail: 'courses, policy, hiring, upskilling', icon: Target },
    { label: 'Measure', detail: 'outcomes and market response', icon: TrendingUp },
  ]

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
      {steps.map((s, i) => {
        const Icon = s.icon
        return (
          <div key={s.label} className="relative rounded-lg border p-4" style={{ borderColor: 'var(--border)', background: 'var(--fill)' }}>
            {i < steps.length - 1 && <ArrowRight className="absolute right-3 top-4 hidden h-4 w-4 sm:block" style={{ color: 'var(--label-tertiary)' }} />}
            <Icon className="h-4 w-4" style={{ color: 'var(--indigo)' }} />
            <p className="mt-3 text-[14px] font-semibold">{s.label}</p>
            <p className="mt-1 text-[12.5px] leading-snug" style={{ color: 'var(--label-tertiary)' }}>{s.detail}</p>
          </div>
        )
      })}
    </div>
  )
}

export function StakeholderValueGrid() {
  const values = [
    { stakeholder: 'Institutions', value: 'Which courses to add, retire, or partner on', icon: GraduationCap, color: 'var(--indigo)' },
    { stakeholder: 'Government', value: 'Where to fund training before shortages become binding', icon: MapPin, color: 'var(--teal)' },
    { stakeholder: 'Employers', value: 'Where qualified talent is coming from and what to pay', icon: Building2, color: 'var(--green)' },
    { stakeholder: 'Students', value: 'Which skill moves unlock the most roles and income', icon: Route, color: 'var(--orange)' },
  ]

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {values.map((v) => {
        const Icon = v.icon
        return (
          <div key={v.stakeholder} className="rounded-lg border p-4" style={{ borderColor: 'var(--border)', background: 'var(--fill)' }}>
            <Icon className="h-4 w-4" style={{ color: v.color }} />
            <p className="mt-3 text-[14px] font-semibold">{v.stakeholder}</p>
            <p className="mt-1 text-[12.5px] leading-snug" style={{ color: 'var(--label-tertiary)' }}>{v.value}</p>
          </div>
        )
      })}
    </div>
  )
}
