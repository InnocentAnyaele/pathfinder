import React from 'react'

interface PanelProps {
  title: string
  subtitle?: string
  children: React.ReactNode
  className?: string
  eyebrow?: string
  action?: React.ReactNode
}

export function Panel({ title, subtitle, children, className = '', eyebrow, action }: PanelProps) {
  return (
    <section className={`glass overflow-hidden ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-4 border-b px-4 py-4 sm:px-6 sm:py-5" style={{ borderColor: 'var(--border)' }}>
        <div className="min-w-0">
          {eyebrow && <p className="mb-1 text-[12.5px] font-semibold uppercase tracking-[0.1em]" style={{ color: 'var(--label-tertiary)' }}>{eyebrow}</p>}
          <h2 className="text-[18px] font-semibold " style={{ color: 'var(--label)' }}>{title}</h2>
          {subtitle && <p className="mt-1 text-[14.5px]" style={{ color: 'var(--label-secondary)' }}>{subtitle}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </section>
  )
}
