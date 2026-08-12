'use client'

import { useEffect, useState } from 'react'

interface Ring {
  value: number
  color: string
  label: string
}

export function ActivityRings({ rings, size = 200 }: { rings: Ring[]; size?: number }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80)
    return () => clearTimeout(t)
  }, [])

  const strokeWidth = size * 0.075
  const gap = strokeWidth * 0.35
  const center = size / 2

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {rings.map((ring, i) => {
          const r = center - strokeWidth / 2 - i * (strokeWidth + gap)
          const circumference = 2 * Math.PI * r
          const safeVal = Math.max(0, Math.min(ring.value, 100))
          const offset = circumference * (1 - (mounted ? safeVal : 0) / 100)
          return (
            <g key={i}>
              <circle cx={center} cy={center} r={r} fill="none" stroke="var(--fill-strong)" strokeWidth={strokeWidth} />
              <circle
                cx={center}
                cy={center}
                r={r}
                fill="none"
                stroke={ring.color}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                style={{ transition: `stroke-dashoffset 1.4s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s` }}
              />
            </g>
          )
        })}
      </svg>
    </div>
  )
}
