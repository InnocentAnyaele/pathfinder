export function Logo({ subtitle }: { subtitle?: string }) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <div
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-[14px] font-semibold"
        style={{ background: 'var(--indigo)', color: '#fff' }}
      >
        P
      </div>
      <div className="flex flex-col justify-center leading-none">
        <span className="text-[16px] font-semibold tracking-tight" style={{ color: 'var(--label)' }}>Pathfinder</span>
        {subtitle && <span className="mt-1 text-[11px] font-medium uppercase tracking-wide" style={{ color: 'var(--label-tertiary)' }}>{subtitle}</span>}
      </div>
    </div>
  )
}
