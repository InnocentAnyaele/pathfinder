export function Logo({ subtitle }: { subtitle?: string }) {
  return (
    <div className="inline-flex items-center gap-3">
      <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg shadow-md ring-1 ring-indigo-400/30">
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <defs>
            <linearGradient id="mock-logo-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#6366F1" />
              <stop offset="1" stopColor="#312E81" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill="url(#mock-logo-bg)" />
          <path d="M12 52 L12 38 L30 38 L30 24 L48 24 L48 12" stroke="white" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="12" cy="52" r="4.5" fill="#C7D2FE" />
          <circle cx="30" cy="24" r="3.5" fill="white" opacity="0.6" />
          <circle cx="48" cy="12" r="7.5" fill="white" />
          <circle cx="48" cy="12" r="4.5" fill="#312E81" />
          <circle cx="48" cy="12" r="1.8" fill="white" />
        </svg>
      </div>
      <div className="flex flex-col justify-center leading-none">
        <span className="text-[19px] font-semibold" style={{ color: 'var(--label)' }}>Pathfinder</span>
        {subtitle && <span className="mt-1 text-[12px] font-semibold uppercase" style={{ color: 'var(--label-tertiary)' }}>{subtitle}</span>}
      </div>
    </div>
  )
}
