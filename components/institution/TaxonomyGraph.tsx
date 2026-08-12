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

function band(index: number, count: number, lo: number, hi: number) {
  if (count <= 1) return (lo + hi) / 2
  return lo + (index / (count - 1)) * (hi - lo)
}

function useLayout(c: Concentration) {
  return useMemo(() => {
    const nodes: GraphNode[] = []
    const edges: GraphEdge[] = []

    nodes.push({ id: 'conc', label: c.name, x: 6, y: 50, kind: 'concentration' })
    nodes.push({ id: 'occ', label: c.occupation.name, x: 94, y: 50, kind: 'occupation' })

    c.courses.forEach((course, i) => {
      const y = band(i, c.courses.length, 12, 88)
      nodes.push({ id: `course-${course.id}`, label: course.name, x: 32, y, kind: 'course' })
      edges.push({ id: `conc-${course.id}`, from: 'conc', to: `course-${course.id}`, color: 'var(--border-strong)' })
    })

    const requiredNames = new Set(c.occupation.requiredSkills.map((r) => r.skill.toLowerCase().trim()))
    const taughtNames = new Set(c.courses.flatMap((co) => co.skills.map((s) => s.toLowerCase().trim())))

    const matchedSkills = c.courses.flatMap((co) => co.skills).filter((s, i, arr) => arr.indexOf(s) === i && requiredNames.has(s.toLowerCase().trim()))
    const surplusSkills = c.courses.flatMap((co) => co.skills).filter((s, i, arr) => arr.indexOf(s) === i && !requiredNames.has(s.toLowerCase().trim()))
    const gapSkills = c.occupation.requiredSkills.map((r) => r.skill).filter((s) => !taughtNames.has(s.toLowerCase().trim()))

    surplusSkills.forEach((s, i) => {
      const y = band(i, surplusSkills.length, 6, 26)
      const id = `skill-${s}`
      nodes.push({ id, label: s, x: 64, y, kind: 'skill', state: 'surplus' })
      c.courses.forEach((course) => {
        if (courseTeaches(course, s)) edges.push({ id: `${course.id}-${id}`, from: `course-${course.id}`, to: id, color: 'var(--label-tertiary)' })
      })
    })

    matchedSkills.forEach((s, i) => {
      const y = band(i, matchedSkills.length, 34, 66)
      const id = `skill-${s}`
      nodes.push({ id, label: s, x: 64, y, kind: 'skill', state: 'matched' })
      c.courses.forEach((course) => {
        if (courseTeaches(course, s)) edges.push({ id: `${course.id}-${id}`, from: `course-${course.id}`, to: id, color: 'var(--green)' })
      })
      edges.push({ id: `occ-${id}`, from: 'occ', to: id, color: 'var(--green)' })
    })

    gapSkills.forEach((s, i) => {
      const y = band(i, gapSkills.length, 74, 94)
      const id = `skill-${s}`
      nodes.push({ id, label: s, x: 64, y, kind: 'skill', state: 'gap' })
      edges.push({ id: `occ-${id}`, from: 'occ', to: id, color: 'var(--orange)' })
    })

    return { nodes, edges }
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

export function TaxonomyGraph({ concentration }: { concentration: Concentration }) {
  const { nodes, edges } = useLayout(concentration)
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
      <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px]" style={{ color: 'var(--label-tertiary)' }}>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: 'var(--green)' }} />Covered — taught and required</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: 'var(--orange)' }} />Gap — required, not taught</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: 'var(--label-tertiary)' }} />Taught, not required elsewhere</span>
      </div>

      <div className="relative w-full overflow-x-auto">
        <div className="relative" style={{ minWidth: 720, height: 460 }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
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
                  strokeWidth={isEmph ? 0.6 : 0.35}
                  opacity={isDimmed ? 0.15 : 0.85}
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
            const Icon = n.kind === 'concentration' ? GraduationCap : n.kind === 'occupation' ? Briefcase : n.kind === 'course' ? BookOpen : null
            return (
              <div
                key={n.id}
                onMouseEnter={() => setHovered(n.id)}
                onMouseLeave={() => setHovered(null)}
                title={n.label}
                className="absolute flex max-w-[190px] cursor-default items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 shadow-sm transition-all"
                style={{
                  left: `${n.x}%`,
                  top: `${n.y}%`,
                  transform: `translate(-50%, -50%) scale(${isHovered ? 1.06 : 1})`,
                  background: n.kind === 'skill' ? `color-mix(in srgb, ${tint} 14%, var(--surface-solid))` : style.bg,
                  color: n.kind === 'skill' ? tint : style.text,
                  border: `1.5px solid ${n.kind === 'skill' ? tint : style.border}`,
                  opacity: isDimmed ? 0.35 : 1,
                  zIndex: isHovered ? 10 : 1,
                  fontSize: n.kind === 'skill' ? 12.5 : n.kind === 'course' ? 13 : 14,
                  fontWeight: n.kind === 'concentration' || n.kind === 'occupation' ? 600 : 500,
                }}
              >
                {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
                <span className="truncate">{n.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
