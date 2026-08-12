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
    <section className={`glass overflow-hidden rounded-2xl ${className}`}>
      <div className="flex items-start justify-between gap-4 border-b px-6 py-5" style={{ borderColor: 'var(--border)' }}>
        <div>
          {eyebrow && <p className="mb-1 text-[12.5px] font-semibold uppercase tracking-[0.1em]" style={{ color: 'var(--label-tertiary)' }}>{eyebrow}</p>}
          <h2 className="text-[18px] font-semibold " style={{ color: 'var(--label)' }}>{title}</h2>
          {subtitle && <p className="mt-1 text-[14.5px]" style={{ color: 'var(--label-secondary)' }}>{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="p-6">{children}</div>
    </section>
  )
}
