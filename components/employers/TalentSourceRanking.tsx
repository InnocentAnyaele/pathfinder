import { HorizontalBarChart } from '@/components/charts/HorizontalBarChart'

const sources = [
  { name: 'University of Rwanda — Software Engineering', value: 82, color: 'var(--green)' },
  { name: 'Rwanda Polytechnic — Software Engineering', value: 68, color: 'var(--indigo)' },
  { name: 'University of Rwanda — Data Science', value: 54, color: 'var(--indigo)' },
  { name: 'Rwanda Polytechnic — IT Support', value: 41, color: 'var(--label-tertiary)' },
]

export function TalentSourceRanking() {
  return (
    <div>
      <HorizontalBarChart data={sources} unit="%" height={sources.length * 46 + 10} />
      <p className="mt-2 text-[13px]" style={{ color: 'var(--label-tertiary)' }}>Share of &ldquo;Software Engineer&rdquo; required skills covered by each program&rsquo;s curriculum — highest first.</p>
    </div>
  )
}
