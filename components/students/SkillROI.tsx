import { ArrowRight } from 'lucide-react'

const impact = [
  { skill: 'Docker', extraPostings: 214, fitDelta: 12 },
  { skill: 'Cloud fundamentals (AWS)', extraPostings: 187, fitDelta: 9 },
  { skill: 'Git workflows', extraPostings: 96, fitDelta: 4 },
]

export function SkillROI() {
  return (
    <div className="space-y-2">
      {impact.map((r) => (
        <div key={r.skill} className="flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-[var(--surface-hover)]">
          <span className="min-w-0 flex-1 truncate text-[14.5px] font-medium">{r.skill}</span>
          <span className="tnum shrink-0 text-[14px]" style={{ color: 'var(--label-secondary)' }}>
            +{r.extraPostings} postings
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[12.5px] font-medium" style={{ background: 'color-mix(in srgb, var(--green) 15%, transparent)', color: 'var(--green)' }}>
            <ArrowRight className="h-3 w-3" />
            +{r.fitDelta}pt fit
          </span>
        </div>
      ))}
      <p className="pt-1 text-[13px]" style={{ color: 'var(--label-tertiary)' }}>Estimated effect of adding one skill to your profile, based on current postings for matched roles.</p>
    </div>
  )
}
