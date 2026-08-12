'use client'

import { useMemo, useState } from 'react'
import { GraduationCap, Briefcase, BookOpen } from 'lucide-react'
import type { Concentration } from '@/lib/curriculumData'
import { courseTeaches } from '@/lib/curriculumData'

interface GraphNode {
  id: string
  label: string
  x: number
  y: number
  kind: 'concentration' | 'course' | 'skill' | 'occupation'
  state?: 'matched' | 'gap' | 'surplus'
}

interface GraphEdge {
  id: string
  from: string
  to: string
  color: string
}

const COL = { conc: 11, course: 38, skill: 65, occ: 89 }
const ROW_PX = 68
const TOP_PAD = 60
const BOTTOM_PAD = 40

function band(index: number, count: number, lo: number, hi: number) {
  if (count <= 1) return (lo + hi) / 2
  return lo + (index / (count - 1)) * (hi - lo)
}

function useLayout(c: Concentration) {
  return useMemo(() => {
    const nodes: GraphNode[] = []
    const edges: GraphEdge[] = []

    const requiredNames = new Set(c.occupation.requiredSkills.map((r) => r.skill.toLowerCase().trim()))
    const taughtNames = new Set(c.courses.flatMap((co) => co.skills.map((s) => s.toLowerCase().trim())))

    const matchedSkills = c.courses.flatMap((co) => co.skills).filter((s, i, arr) => arr.indexOf(s) === i && requiredNames.has(s.toLowerCase().trim()))
    const surplusSkills = c.courses.flatMap((co) => co.skills).filter((s, i, arr) => arr.indexOf(s) === i && !requiredNames.has(s.toLowerCase().trim()))
    const gapSkills = c.occupation.requiredSkills.map((r) => r.skill).filter((s) => !taughtNames.has(s.toLowerCase().trim()))
    const allSkills = [...surplusSkills, ...matchedSkills, ...gapSkills]

    const rowCount = Math.max(c.courses.length, allSkills.length, 1)
    const heightPx = rowCount * ROW_PX + TOP_PAD + BOTTOM_PAD
    const yLo = (TOP_PAD / heightPx) * 100
    const yHi = 100 - (BOTTOM_PAD / heightPx) * 100

    nodes.push({ id: 'conc', label: c.name, x: COL.conc, y: 50, kind: 'concentration' })
    nodes.push({ id: 'occ', label: c.occupation.name, x: COL.occ, y: 50, kind: 'occupation' })

    c.courses.forEach((course, i) => {
      const y = band(i, c.courses.length, yLo, yHi)
      nodes.push({ id: `course-${course.id}`, label: course.name, x: COL.course, y, kind: 'course' })
      edges.push({ id: `conc-${course.id}`, from: 'conc', to: `course-${course.id}`, color: 'var(--border-strong)' })
    })

    allSkills.forEach((s, i) => {
      const state: GraphNode['state'] = matchedSkills.includes(s) ? 'matched' : gapSkills.includes(s) ? 'gap' : 'surplus'
      const y = band(i, allSkills.length, yLo, yHi)
      const id = `skill-${s}`
      nodes.push({ id, label: s, x: COL.skill, y, kind: 'skill', state })

      if (state !== 'gap') {
        c.courses.forEach((course) => {
          if (courseTeaches(course, s)) {
            edges.push({ id: `${course.id}-${id}`, from: `course-${course.id}`, to: id, color: state === 'matched' ? 'var(--green)' : 'var(--label-tertiary)' })
          }
        })
      }
      if (state !== 'surplus') {
        edges.push({ id: `occ-${id}`, from: 'occ', to: id, color: state === 'matched' ? 'var(--green)' : 'var(--orange)' })
      }
    })

    return { nodes, edges, heightPx }
  }, [c])
}

function linkPath(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`
}

const nodeStyle: Record<GraphNode['kind'], { bg: string; text: string; border: string }> = {
  concentration: { bg: 'var(--indigo)', text: '#fff', border: 'var(--indigo)' },
  occupation: { bg: 'var(--purple)', text: '#fff', border: 'var(--purple)' },
  course: { bg: 'var(--surface-solid)', text: 'var(--label)', border: 'var(--border-strong)' },
  skill: { bg: 'var(--surface-solid)', text: 'var(--label)', border: 'var(--border-strong)' },
}

const skillTint: Record<NonNullable<GraphNode['state']>, string> = {
  matched: 'var(--green)',
  gap: 'var(--orange)',
  surplus: 'var(--label-tertiary)',
}

const columnHeaders = [
  { x: COL.conc, label: 'Concentration' },
  { x: COL.course, label: 'Courses taught' },
  { x: COL.skill, label: 'Skills' },
  { x: COL.occ, label: 'Occupation' },
]

export function TaxonomyGraph({ concentration }: { concentration: Concentration }) {
  const { nodes, edges, heightPx } = useLayout(concentration)
  const [hovered, setHovered] = useState<string | null>(null)

  const connected = useMemo(() => {
    if (!hovered) return null
    const set = new Set<string>([hovered])
    edges.forEach((e) => {
      if (e.from === hovered) set.add(e.to)
      if (e.to === hovered) set.add(e.from)
    })
    return set
  }, [hovered, edges])

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px]" style={{ color: 'var(--label-secondary)' }}>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--green)' }} />Covered — taught and required</span>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--orange)' }} />Gap — required, not taught</span>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--label-tertiary)' }} />Taught, not required elsewhere</span>
      </div>

      <div className="relative w-full overflow-auto rounded-xl" style={{ maxHeight: 560, background: 'var(--fill)' }}>
        <div className="relative" style={{ minWidth: 1040, height: heightPx }}>
          {columnHeaders.map((h) => (
            <div
              key={h.label}
              className="absolute text-center text-[11.5px] font-semibold uppercase tracking-wide"
              style={{ left: `${h.x}%`, top: 18, transform: 'translateX(-50%)', color: 'var(--label-tertiary)', width: 160 }}
            >
              {h.label}
            </div>
          ))}

          <svg viewBox={`0 0 100 100`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            {edges.map((e) => {
              const from = nodes.find((n) => n.id === e.from)!
              const to = nodes.find((n) => n.id === e.to)!
              const isDimmed = connected && !(connected.has(e.from) && connected.has(e.to))
              const isEmph = connected && connected.has(e.from) && connected.has(e.to)
              return (
                <path
                  key={e.id}
                  d={linkPath(from.x, from.y, to.x, to.y)}
                  fill="none"
                  stroke={e.color}
                  strokeWidth={isEmph ? 2.4 : 1.5}
                  opacity={isDimmed ? 0.12 : isEmph ? 1 : 0.55}
                  vectorEffect="non-scaling-stroke"
                  style={{ transition: 'opacity 0.15s ease' }}
                />
              )
            })}
          </svg>

          {nodes.map((n) => {
            const style = nodeStyle[n.kind]
            const tint = n.state ? skillTint[n.state] : undefined
            const isDimmed = connected && !connected.has(n.id)
            const isHovered = hovered === n.id
            const isAnchor = n.kind === 'concentration' || n.kind === 'occupation'
            const Icon = n.kind === 'concentration' ? GraduationCap : n.kind === 'occupation' ? Briefcase : n.kind === 'course' ? BookOpen : null
            return (
              <div
                key={n.id}
                onMouseEnter={() => setHovered(n.id)}
                onMouseLeave={() => setHovered(null)}
                title={n.label}
                className="absolute flex cursor-default items-start gap-1.5 shadow-sm transition-all"
                style={{
                  left: `${n.x}%`,
                  top: `${n.y}%`,
                  width: isAnchor ? 190 : n.kind === 'course' ? 190 : 170,
                  transform: `translate(-50%, -50%) scale(${isHovered ? 1.05 : 1})`,
                  background: n.kind === 'skill' ? `color-mix(in srgb, ${tint} 14%, var(--surface-solid))` : style.bg,
                  color: n.kind === 'skill' ? tint : style.text,
                  border: `1.5px solid ${n.kind === 'skill' ? tint : style.border}`,
                  opacity: isDimmed ? 0.3 : 1,
                  zIndex: isHovered ? 10 : 1,
                  borderRadius: isAnchor ? 999 : 12,
                  padding: isAnchor ? '10px 14px' : '8px 10px',
                  fontSize: n.kind === 'skill' ? 12.5 : n.kind === 'course' ? 13 : 14,
                  fontWeight: isAnchor ? 600 : 500,
                  lineHeight: 1.3,
                }}
              >
                {Icon && <Icon className="h-3.5 w-3.5 shrink-0 translate-y-[1px]" />}
                <span className="[overflow-wrap:anywhere]">{n.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
