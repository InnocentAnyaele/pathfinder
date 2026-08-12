import { useEffect, useState } from 'react'

export function useCountUp(target: number, durationMs = 1200) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    const start = Date.now()
    const stepMs = 30

    const id = setInterval(() => {
      const elapsed = Date.now() - start
      const t = Math.min(1, elapsed / durationMs)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(target * eased)
      if (t >= 1) clearInterval(id)
    }, stepMs)

    return () => clearInterval(id)
  }, [target, durationMs])

  return value
}
