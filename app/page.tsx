'use client'

import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  BookOpen,
  Target,
  AlertTriangle,
  Building2,
  ShieldCheck,
  Landmark,
  BarChart3,
  Cloud,
  Compass,
  LayoutGrid,
  Network,
  Library,
  TrendingUp,
  GraduationCap,
  Users,
  MapPin,
  Timer,
  Radar as RadarIcon,
  Route,
  Gauge,
} from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { StatCard } from '@/components/ui/StatCard'
import { DataBadge } from '@/components/ui/DataBadge'
import { Panel } from '@/components/ui/Panel'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { GraduateOutcomesTable } from '@/components/panels/GraduateOutcomesTable'
import { TopEmployersPanel } from '@/components/panels/TopEmployersPanel'
import { ActivityRings } from '@/components/charts/ActivityRings'
import { HorizontalBarChart } from '@/components/charts/HorizontalBarChart'
import { SkillRadar } from '@/components/charts/SkillRadar'
import { TrendArea } from '@/components/charts/TrendArea'
import { SupplyDemandBars } from '@/components/charts/SupplyDemandBars'
import { ScarcityScatter } from '@/components/charts/ScarcityScatter'
import { DonutChart } from '@/components/charts/DonutChart'
import { SkillsGapExplorer } from '@/components/institution/SkillsGapExplorer'
import { CurriculumForecast } from '@/components/institution/CurriculumForecast'
import { TaxonomyCatalog } from '@/components/institution/TaxonomyCatalog'
import { NST2Tracker } from '@/components/government/NST2Tracker'
import { TrainingROI } from '@/components/government/TrainingROI'
import { SkillsTrendChart } from '@/components/government/SkillsTrendChart'
import { TalentSourceRanking } from '@/components/employers/TalentSourceRanking'
import { HiringDifficulty } from '@/components/employers/HiringDifficulty'
import { SkillROI } from '@/components/students/SkillROI'
import { CareerPathway } from '@/components/students/CareerPathway'
import {
  DecisionLoop,
  EmployerTalentFlowMap,
  GovernmentPriorityMap,
  InstitutionMarketMap,
  StakeholderValueGrid,
  StudentOpportunityMap,
  WorkforceSignalLayer,
} from '@/components/insights/StakeholderIntelligence'
import { concentrations } from '@/lib/curriculumData'

// ── Static concept data — illustrative only ────────────────────────────────

const programs = [
  { id: 'sw-eng', name: 'Software & Data Engineering', alignmentScore: 82, employmentRate: 88, relevantRoleRate: 74 },
  { id: 'health', name: 'Health Sciences', alignmentScore: 76, employmentRate: 91, relevantRoleRate: 83 },
  { id: 'biz-fin', name: 'Business & Finance', alignmentScore: 71, employmentRate: 79, relevantRoleRate: 68 },
  { id: 'eee', name: 'Electrical & Mechanical Engineering', alignmentScore: 64, employmentRate: 72, relevantRoleRate: 59 },
  { id: 'agri', name: 'Agribusiness', alignmentScore: 58, employmentRate: 68, relevantRoleRate: 47 },
  { id: 'construction', name: 'Construction & Civil Works', alignmentScore: 55, employmentRate: 64, relevantRoleRate: 44 },
]

const employers = [
  { id: 1, name: 'BK Tech Solutions', sector: 'ICT', openRoles: 14, topSkills: ['Python', 'SQL', 'Cloud'] },
  { id: 2, name: 'Zipline Rwanda', sector: 'ICT / Logistics', openRoles: 9, topSkills: ['React', 'APIs', 'Docker'] },
  { id: 3, name: 'King Faisal Hospital', sector: 'Health', openRoles: 11, topSkills: ['Clinical care', 'EHR systems'] },
  { id: 4, name: 'Bank of Kigali', sector: 'Finance', openRoles: 8, topSkills: ['Financial reporting', 'Excel'] },
  { id: 5, name: 'REG (Rwanda Energy Group)', sector: 'Energy', openRoles: 6, topSkills: ['PLC', 'Grid systems'] },
]

const sectorTrend = [
  { label: 'Mar', value: 5200 }, { label: 'Apr', value: 5680 }, { label: 'May', value: 6040 },
  { label: 'Jun', value: 6510 }, { label: 'Jul', value: 7120 }, { label: 'Aug', value: 7860 },
]

const sectors = [
  { name: 'ICT', supply: 2400, demand: 5100 },
  { name: 'Construction', supply: 1800, demand: 2900 },
  { name: 'Health sciences', supply: 2100, demand: 2300 },
  { name: 'Agribusiness', supply: 3200, demand: 2600 },
]

const scarcityData = [
  { skill: 'Cloud infrastructure', supply: 22, demand: 78 },
  { skill: 'Cybersecurity', supply: 18, demand: 64 },
  { skill: 'Data analysis', supply: 48, demand: 66 },
  { skill: 'Accounting', supply: 71, demand: 52 },
  { skill: 'Customer service', supply: 80, demand: 58 },
  { skill: 'Digital marketing', supply: 40, demand: 45 },
]

const regionShare = [
  { name: 'Kigali city', value: 68, color: 'var(--blue)' },
  { name: 'Southern', value: 12, color: 'var(--purple)' },
  { name: 'Northern', value: 8, color: 'var(--teal)' },
  { name: 'Eastern', value: 7, color: 'var(--orange)' },
  { name: 'Western', value: 5, color: 'var(--pink)' },
]

const matchedRoles = [
  { name: 'Software developer', value: 78, color: 'var(--green)' },
  { name: 'Data analyst', value: 71, color: 'var(--indigo)' },
  { name: 'IT support specialist', value: 65, color: 'var(--indigo)' },
  { name: 'Business analyst', value: 54, color: 'var(--label-tertiary)' },
]

const studentRadar = [
  { axis: 'Python', you: 85, required: 80 },
  { axis: 'SQL', you: 75, required: 70 },
  { axis: 'Cloud (AWS)', you: 20, required: 75 },
  { axis: 'Docker', you: 15, required: 65 },
  { axis: 'Git workflows', you: 30, required: 60 },
  { axis: 'Communication', you: 80, required: 55 },
]

const mySkills = ['Python', 'SQL', 'Excel', 'Communication', 'Teamwork']
const gapSkills = ['Docker', 'Git workflows', 'Cloud fundamentals (AWS)']

// ── Navigation model: stakeholder -> sections ──────────────────────────────

type TabId = 'institution' | 'government' | 'employers' | 'students'

interface SectionDef {
  id: string
  label: string
  icon: LucideIcon
}

const sectionsByTab: Record<TabId, SectionDef[]> = {
  institution: [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'explorer', label: 'Skills gap explorer', icon: Network },
    { id: 'catalog', label: 'Full catalog', icon: Library },
    { id: 'forecast', label: 'Curriculum forecast', icon: TrendingUp },
    { id: 'outcomes', label: 'Graduate outcomes', icon: GraduationCap },
    { id: 'employer-signals', label: 'Top employers', icon: Users },
  ],
  government: [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'gaps', label: 'Sector supply & demand', icon: BarChart3 },
    { id: 'targets', label: 'NST-2 targets', icon: Target },
    { id: 'roi', label: 'Training ROI', icon: Gauge },
    { id: 'trends', label: 'Skills trends', icon: TrendingUp },
  ],
  employers: [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'scarcity', label: 'Skill scarcity', icon: RadarIcon },
    { id: 'regions', label: 'Regional distribution', icon: MapPin },
    { id: 'sources', label: 'Talent sources', icon: Users },
    { id: 'difficulty', label: 'Hiring difficulty', icon: Timer },
  ],
  students: [
    { id: 'overview', label: 'Your matches', icon: LayoutGrid },
    { id: 'profile', label: 'Skill profile', icon: RadarIcon },
    { id: 'roi', label: 'Skill ROI', icon: TrendingUp },
    { id: 'pathway', label: 'Career pathway', icon: Route },
  ],
}

const tabs: { id: TabId; label: string; icon: LucideIcon }[] = [
  { id: 'institution', label: 'Academic institutions', icon: BookOpen },
  { id: 'government', label: 'Government & policy', icon: Landmark },
  { id: 'employers', label: 'Employers', icon: Building2 },
  { id: 'students', label: 'Students', icon: Compass },
]

function Header({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <header className="reveal flex flex-col gap-4 pb-2">
      <div>
        <p className="mb-1 text-[12.5px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'var(--label-tertiary)' }}>{eyebrow}</p>
        <h1 className="text-[25px] font-semibold leading-tight tracking-tight sm:text-[28px]">{title}</h1>
        <p className="mt-1.5 text-[15px]" style={{ color: 'var(--label-secondary)' }}>{subtitle}</p>
        <div className="mt-3"><DataBadge /></div>
      </div>
    </header>
  )
}

export default function Home() {
  const [tab, setTab] = useState<TabId>('institution')
  const [section, setSection] = useState('overview')

  function selectTab(id: TabId) {
    setTab(id)
    setSection('overview')
  }

  const avgAlignment = Math.round(programs.reduce((a, p) => a + p.alignmentScore, 0) / programs.length)
  const avgEmployment = Math.round(programs.reduce((a, p) => a + p.employmentRate, 0) / programs.length)
  const avgRelevant = Math.round(programs.reduce((a, p) => a + p.relevantRoleRate, 0) / programs.length)
  const criticalCount = programs.filter((p) => p.alignmentScore < 60).length
  const totalCourses = concentrations.reduce((a, c) => a + c.courses.length, 0)
  const activeSections = sectionsByTab[tab]

  return (
    <div className="flex min-h-screen w-full">
      {/* Preview rail */}
      <aside className="glass sticky top-0 hidden h-screen w-72 shrink-0 flex-col overflow-y-auto md:flex" style={{ borderRadius: 0, borderTop: 'none', borderBottom: 'none', borderLeft: 'none' }}>
        <div className="flex items-center justify-between px-6 py-6">
          <Logo />
        </div>

        <nav className="flex-1 space-y-1 px-4 pb-4">
          {tabs.map((t) => {
            const Icon = t.icon
            const isActiveTab = tab === t.id
            return (
              <div key={t.id} className="mb-1">
                <button
                  onClick={() => selectTab(t.id)}
                  className="group relative flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-[14.5px] font-medium transition-all"
                  style={{
                    background: isActiveTab ? 'color-mix(in srgb, var(--indigo) 12%, transparent)' : 'transparent',
                    color: isActiveTab ? 'var(--label)' : 'var(--label-secondary)',
                  }}
                >
                  <Icon className="relative h-[18px] w-[18px] shrink-0" style={{ color: isActiveTab ? 'var(--indigo)' : 'var(--label-tertiary)' }} />
                  <span className="relative truncate">{t.label}</span>
                </button>

                {isActiveTab && (
                  <div className="ml-[19px] mt-1 space-y-0.5 border-l pl-4" style={{ borderColor: 'var(--border-strong)' }}>
                    {sectionsByTab[t.id].map((s) => {
                      const SIcon = s.icon
                      const isActiveSection = section === s.id
                      return (
                        <button
                          key={s.id}
                          onClick={() => setSection(s.id)}
                          className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors"
                          style={{
                            background: isActiveSection ? 'var(--fill)' : 'transparent',
                            color: isActiveSection ? 'var(--label)' : 'var(--label-tertiary)',
                            fontWeight: isActiveSection ? 500 : 400,
                          }}
                        >
                          <SIcon className="h-[15px] w-[15px] shrink-0" style={{ color: isActiveSection ? 'var(--indigo)' : 'var(--label-tertiary)' }} />
                          <span className="truncate">{s.label}</span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
      </aside>

      {/* Main canvas */}
      <div className="min-w-0 flex-1">
        <div className="sticky top-0 z-30 border-b bg-[var(--bg)]/95 px-4 py-3 backdrop-blur md:hidden" style={{ borderColor: 'var(--border)' }}>
          <div className="mb-3 flex items-center justify-between gap-3">
            <Logo />
            <ThemeToggle />
          </div>
          <div className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
            {tabs.map((t) => {
              const Icon = t.icon
              const isActive = tab === t.id
              return (
                <button
                  key={t.id}
                  onClick={() => selectTab(t.id)}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors"
                  style={{
                    background: isActive ? 'var(--surface-solid)' : 'transparent',
                    color: isActive ? 'var(--label)' : 'var(--label-secondary)',
                    border: `1px solid ${isActive ? 'var(--border-strong)' : 'transparent'}`,
                  }}
                >
                  <Icon className="h-3.5 w-3.5" style={{ color: isActive ? 'var(--indigo)' : 'var(--label-tertiary)' }} />
                  {t.label.replace('Academic institutions', 'Institutions').replace('Government & policy', 'Government')}
                </button>
              )
            })}
          </div>
          <div className="-mx-1 mt-2 flex gap-1 overflow-x-auto px-1 pb-1">
            {activeSections.map((s) => {
              const SIcon = s.icon
              const isActive = section === s.id
              return (
                <button
                  key={s.id}
                  onClick={() => setSection(s.id)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12.5px] transition-colors"
                  style={{
                    background: isActive ? 'color-mix(in srgb, var(--indigo) 10%, transparent)' : 'transparent',
                    color: isActive ? 'var(--indigo)' : 'var(--label-tertiary)',
                  }}
                >
                  <SIcon className="h-3.5 w-3.5" />
                  {s.label}
                </button>
              )
            })}
          </div>
        </div>

        <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 md:px-10 md:py-8">
          <div className="mb-8 hidden items-center justify-end gap-3 md:flex">
            <ThemeToggle />
          </div>

          {/* ── Institution ─────────────────────────────────────────────── */}

          {tab === 'institution' && section === 'overview' && (
            <div className="space-y-6">
              <Header eyebrow="Institution dashboard" title="University of Rwanda" subtitle={`Curriculum-to-market alignment across ${programs.length} concentrations.`} />
              <WorkforceSignalLayer />
              <div className="reveal"><Panel title="Stakeholder value snapshot" subtitle="The same labor-market graph answers different decisions for each audience."><StakeholderValueGrid /></Panel></div>
              <div className="reveal glass grid grid-cols-1 gap-6 p-5 sm:p-7 md:grid-cols-[auto_1fr] md:items-center">
                <div className="mx-auto md:mx-0">
                  <ActivityRings size={188} rings={[{ value: avgAlignment, color: 'var(--indigo)', label: 'Alignment' }, { value: avgEmployment, color: 'var(--teal)', label: 'Employed' }, { value: avgRelevant, color: 'var(--pink)', label: 'Relevant role' }]} />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
                  {[{ label: 'Alignment', value: avgAlignment, color: 'var(--indigo)' }, { label: 'Employed', value: avgEmployment, color: 'var(--teal)' }, { label: 'Relevant role', value: avgRelevant, color: 'var(--pink)' }].map((r) => (
                    <div key={r.label}>
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full" style={{ background: r.color }} />
                        <span className="text-[13px] font-medium" style={{ color: 'var(--label-secondary)' }}>{r.label}</span>
                      </div>
                      <p className="tnum mt-1 text-[26px] font-semibold">{r.value}<span className="text-base font-medium" style={{ color: 'var(--label-tertiary)' }}>%</span></p>
                    </div>
                  ))}
                </div>
              </div>
              <section className="reveal grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatCard label="Concentrations" value={programs.length} description="Programs mapped to labor-market indicators." icon={BookOpen} color="var(--blue)" trend={[4, 4, 5, 5, 6, 6]} />
                <StatCard label="Needs attention" value={criticalCount} description="Below the 60-point alignment threshold." icon={AlertTriangle} color={criticalCount > 0 ? 'var(--orange)' : 'var(--green)'} trend={[3, 3, 2, 3, 2, criticalCount]} />
                <StatCard label="Employer signals" value={employers.length} description="Hiring-demand inputs connected to the portfolio." icon={Building2} color="var(--green)" trend={[2, 3, 3, 4, 5, employers.length]} />
              </section>
              <div className="reveal"><Panel title="Curriculum decision map" subtitle="Where labor demand, curriculum fit and graduate outcomes point to the next program moves."><InstitutionMarketMap /></Panel></div>
              <div className="reveal grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button onClick={() => setSection('explorer')} className="glass rounded-2xl p-5 text-left transition-transform hover:-translate-y-0.5">
                  <Network className="h-5 w-5" style={{ color: 'var(--indigo)' }} />
                  <p className="mt-3 text-[15px] font-semibold">Skills gap explorer →</p>
                  <p className="mt-1 text-[13px]" style={{ color: 'var(--label-secondary)' }}>See exactly where curriculum and market demand diverge, concentration by concentration.</p>
                </button>
                <button onClick={() => setSection('catalog')} className="glass rounded-2xl p-5 text-left transition-transform hover:-translate-y-0.5">
                  <Library className="h-5 w-5" style={{ color: 'var(--purple)' }} />
                  <p className="mt-3 text-[15px] font-semibold">Full catalog →</p>
                  <p className="mt-1 text-[13px]" style={{ color: 'var(--label-secondary)' }}>Every concentration, course and skill taught — and every occupation and skill required.</p>
                </button>
              </div>
            </div>
          )}

          {tab === 'institution' && section === 'explorer' && (
            <div className="space-y-6">
              <Header eyebrow="Skills gap explorer" title="Degree → concentration → course → skills" subtitle="Compared against occupation → skills required by the market. Select a concentration to trace the connections." />
              <div className="reveal"><SkillsGapExplorer /></div>
            </div>
          )}

          {tab === 'institution' && section === 'catalog' && (
            <div className="space-y-6">
              <Header eyebrow="Full catalog" title="Complete curriculum & occupation reference" subtitle={`Every course under every concentration, and every skill they teach — alongside every linked occupation and what it requires. ${totalCourses} courses in total.`} />
              <div className="reveal"><TaxonomyCatalog /></div>
            </div>
          )}

          {tab === 'institution' && section === 'forecast' && (
            <div className="space-y-6">
              <Header eyebrow="Curriculum forecast" title="What to add next, and why" subtitle="Highest-demand gap skills across all concentrations, ranked by market trend." />
              <div className="reveal"><Panel title="Curriculum alignment forecast" subtitle="Rising-demand skills not yet covered by any course."><CurriculumForecast /></Panel></div>
            </div>
          )}

          {tab === 'institution' && section === 'outcomes' && (
            <div className="space-y-6">
              <Header eyebrow="Graduate outcomes" title="Employment and role-relevance" subtitle="By concentration, most recent cohort." />
              <div className="reveal"><Panel title="Graduate outcomes" subtitle="Employment and role-relevance by concentration."><GraduateOutcomesTable programs={programs} /></Panel></div>
            </div>
          )}

          {tab === 'institution' && section === 'employer-signals' && (
            <div className="space-y-6">
              <Header eyebrow="Employer signals" title="Top employers" subtitle="Who is hiring your graduates, and what they are asking for." />
              <div className="reveal"><Panel title="Top employers" subtitle="Ranked by open roles linked to your programs."><TopEmployersPanel employers={employers} /></Panel></div>
            </div>
          )}

          {/* ── Government ───────────────────────────────────────────────── */}

          {tab === 'government' && section === 'overview' && (
            <div className="space-y-6">
              <Header eyebrow="Government dashboard" title="Ministry of Labour — national overview" subtitle="Sector-level supply and demand, mapped to ISCO-08 and ESCO for interoperability." />
              <WorkforceSignalLayer />
              <div className="reveal"><Panel title="Postings tracked" subtitle="Trailing six months, across all integrated sources." eyebrow="Trend">
                <div className="mb-4 flex items-baseline gap-2"><span className="tnum text-[40px] font-semibold">7,860</span><span className="text-[14px] font-medium" style={{ color: 'var(--green)' }}>+51% since March</span></div>
                <TrendArea data={sectorTrend} color="var(--indigo)" />
              </Panel></div>
              <div className="reveal"><Panel title="Policy priority map" subtitle="Ranking sector gaps by shortage size, demand growth, geography and recommended intervention."><GovernmentPriorityMap /></Panel></div>
              <section className="reveal grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatCard label="Occupations mapped" value={3007} description="ISCO-08 / ESCO occupation taxonomy." icon={ShieldCheck} color="var(--blue)" trend={[2.8, 2.9, 2.9, 3.0, 3.0, 3.0]} />
                <StatCard label="Skills mapped" value={13.9} suffix="k" decimals={1} description="ESCO skill taxonomy." icon={Target} color="var(--purple)" trend={[11, 12, 12.5, 13, 13.5, 13.9]} />
                <StatCard label="Sources integrated" value={8} description="Job boards, LinkedIn, and partner feeds." icon={Cloud} color="var(--teal)" trend={[3, 4, 5, 6, 7, 8]} />
              </section>
            </div>
          )}

          {tab === 'government' && section === 'gaps' && (
            <div className="space-y-6">
              <Header eyebrow="Sector supply & demand" title="Where the biggest gaps are" subtitle="Annual graduate output against open vacancies, by priority sector." />
              <div className="reveal"><Panel title="Sector supply vs. demand" eyebrow="Comparison"
                action={<div className="flex items-center gap-4 text-[12.5px]" style={{ color: 'var(--label-tertiary)' }}><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: 'var(--teal)' }} />Supply</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: 'var(--pink)' }} />Demand</span></div>}>
                <SupplyDemandBars data={sectors} />
              </Panel></div>
            </div>
          )}

          {tab === 'government' && section === 'targets' && (
            <div className="space-y-6">
              <Header eyebrow="Are we on track?" title="NST-2 workforce targets" subtitle="Progress against national commitments under the National Strategy for Transformation, phase 2." />
              <div className="reveal"><Panel title="NST-2 workforce targets"><NST2Tracker /></Panel></div>
            </div>
          )}

          {tab === 'government' && section === 'roi' && (
            <div className="space-y-6">
              <Header eyebrow="Training ROI" title="Are donor-funded programs working?" subtitle="Budget, graduate output, and employment outcome per funded program." />
              <div className="reveal"><Panel title="Donor-funded training programs" subtitle="World Bank, GIZ, UNDP and AfDB programs tracked to date."><TrainingROI /></Panel></div>
            </div>
          )}

          {tab === 'government' && section === 'trends' && (
            <div className="space-y-6">
              <Header eyebrow="Skills trends" title="How demand is shifting" subtitle="Four-year demand trajectory for emerging skill areas, used to steer training investment." />
              <div className="reveal"><Panel title="Skill demand, 2021–2024"><SkillsTrendChart /></Panel></div>
            </div>
          )}

          {/* ── Employers ────────────────────────────────────────────────── */}

          {tab === 'employers' && section === 'overview' && (
            <div className="space-y-6">
              <Header eyebrow="Employer view" title="Talent pipeline signal" subtitle="Which skills the market is short on, and where postings concentrate." />
              <WorkforceSignalLayer />
              <section className="reveal grid grid-cols-1 gap-4 sm:grid-cols-4">
                <StatCard label="Postings tracked" value={38.4} suffix="k" decimals={1} icon={BarChart3} color="var(--indigo)" trend={[24, 28, 31, 34, 36, 38.4]} />
                <StatCard label="Sources" value={8} icon={Cloud} color="var(--teal)" trend={[3, 4, 5, 6, 7, 8]} />
                <StatCard label="Postings / month" value={1.1} suffix="k" decimals={1} icon={Target} color="var(--green)" trend={[0.7, 0.8, 0.9, 1.0, 1.0, 1.1]} />
                <StatCard label="Sectors covered" value={9} icon={Building2} color="var(--orange)" trend={[6, 6, 7, 8, 8, 9]} />
              </section>
              <div className="reveal"><Panel title="Talent flow map" subtitle="Which institutions and pathways are producing reachable talent, plus salary and hiring-friction signals."><EmployerTalentFlowMap /></Panel></div>
            </div>
          )}

          {tab === 'employers' && section === 'scarcity' && (
            <div className="space-y-6">
              <Header eyebrow="Skill scarcity" title="What's hardest to hire for" subtitle="Each point is a skill — supply vs. demand. Above the line means the market is short." />
              <div className="reveal"><Panel title="Skill scarcity"><ScarcityScatter data={scarcityData} /></Panel></div>
            </div>
          )}

          {tab === 'employers' && section === 'regions' && (
            <div className="space-y-6">
              <Header eyebrow="Regional distribution" title="Where postings concentrate" subtitle="Share of tracked postings by region." />
              <div className="reveal"><Panel title="Where postings concentrate">
                <DonutChart data={regionShare} centerLabel="Kigali share" centerValue="68%" />
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {regionShare.map((r) => (
                    <div key={r.name} className="flex items-center gap-2 text-[13px]" style={{ color: 'var(--label-secondary)' }}>
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: r.color }} />
                      <span className="truncate">{r.name}</span>
                      <span className="tnum ml-auto font-medium">{r.value}%</span>
                    </div>
                  ))}
                </div>
              </Panel></div>
            </div>
          )}

          {tab === 'employers' && section === 'sources' && (
            <div className="space-y-6">
              <Header eyebrow="Where should we recruit?" title="Best talent sources" subtitle="Which programs to recruit from, ranked by curriculum-to-role skills match, for Software Engineer." />
              <div className="reveal"><Panel title="Best talent sources for Software Engineer"><TalentSourceRanking /></Panel></div>
            </div>
          )}

          {tab === 'employers' && section === 'difficulty' && (
            <div className="space-y-6">
              <Header eyebrow="Hiring difficulty" title="How hard is each role to fill?" subtitle="Difficulty index and average time-to-fill, derived from posting duration and scarcity." />
              <div className="reveal"><Panel title="Hiring difficulty by role"><HiringDifficulty /></Panel></div>
            </div>
          )}

          {/* ── Students ─────────────────────────────────────────────────── */}

          {tab === 'students' && section === 'overview' && (
            <div className="space-y-6">
              <Header eyebrow="Student view" title="Where your skills already fit" subtitle="Pick what you know. See which roles in current postings fit best." />
              <div className="reveal"><Panel title="Opportunity map" subtitle="Role fit, growth, salary band and the smallest next skill moves."><StudentOpportunityMap /></Panel></div>
              <div className="reveal"><Panel title="Your skills">
                <div className="flex flex-wrap gap-2">
                  {mySkills.map((s) => (<span key={s} className="rounded-full px-3.5 py-1.5 text-[14px] font-medium text-white" style={{ background: 'var(--indigo)' }}>{s}</span>))}
                  <span className="rounded-full border border-dashed px-3.5 py-1.5 text-[14px] font-medium" style={{ borderColor: 'var(--border-strong)', color: 'var(--label-tertiary)' }}>+ add a skill</span>
                </div>
              </Panel></div>
              <div className="reveal"><Panel title="Best-fit roles" subtitle="Ranked against current postings."><HorizontalBarChart data={matchedRoles} unit="%" height={220} domainMax={100} /></Panel></div>
              <div className="reveal"><Panel title="Close the gap on software developer" subtitle="Appears in 3 of the top 5 matched postings, not yet in your skill set.">
                <div className="flex flex-wrap gap-2">
                  {gapSkills.map((s) => (<span key={s} className="rounded-full px-3 py-1.5 text-[13px] font-medium" style={{ background: 'color-mix(in srgb, var(--orange) 15%, transparent)', color: 'var(--orange)' }}>{s}</span>))}
                </div>
              </Panel></div>
              <div className="reveal"><Panel title="How Pathfinder turns signals into action"><DecisionLoop /></Panel></div>
            </div>
          )}

          {tab === 'students' && section === 'profile' && (
            <div className="space-y-6">
              <Header eyebrow="Skill profile" title="You vs. the role you want" subtitle="Software developer requirements, mapped against what you already have." />
              <div className="reveal"><Panel title="Skill profile" subtitle="You vs. software developer requirements."
                action={<div className="flex items-center gap-4 text-[12.5px]" style={{ color: 'var(--label-tertiary)' }}><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: 'var(--indigo)' }} />You</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: 'var(--label-tertiary)' }} />Required</span></div>}>
                <SkillRadar data={studentRadar} series={[{ key: 'required', color: 'var(--label-tertiary)' }, { key: 'you', color: 'var(--indigo)' }]} />
              </Panel></div>
            </div>
          )}

          {tab === 'students' && section === 'roi' && (
            <div className="space-y-6">
              <Header eyebrow="Skill ROI" title="What's it worth learning next?" subtitle="Estimated payoff of adding each skill to your profile." />
              <div className="reveal"><Panel title="Skill ROI"><SkillROI /></Panel></div>
            </div>
          )}

          {tab === 'students' && section === 'pathway' && (
            <div className="space-y-6">
              <Header eyebrow="Career pathway" title="Where this role can take you" subtitle="A typical progression from your current level, and what to add at each stage." />
              <div className="reveal"><Panel title="Career pathway"><CareerPathway /></Panel></div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
