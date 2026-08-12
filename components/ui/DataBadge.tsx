import { Database } from 'lucide-react'

export function DataBadge({ source = 'LMIS Data', date = '2024' }: { source?: string; date?: string }) {
  return (
    <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-medium" style={{ color: 'var(--label-secondary)' }}>
      <Database className="h-3 w-3" style={{ color: 'var(--label-tertiary)' }} />
      {source} · {date}
    </span>
  )
}
