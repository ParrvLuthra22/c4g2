'use client'
import { useEffect, useState } from 'react'

interface CountdownTimerProps {
  /** Target hour of day (24h). Defaults to end of day (23:59:59) */
  resetAtHour?: number
  variant?: 'inline' | 'block' | 'hero'
}

function getTimeUntil(targetHour: number) {
  const now = new Date()
  const target = new Date(now)
  target.setHours(targetHour, 59, 59, 0)
  if (target <= now) target.setDate(target.getDate() + 1)
  const diff = target.getTime() - now.getTime()
  return {
    h: Math.floor(diff / 3_600_000),
    m: Math.floor((diff % 3_600_000) / 60_000),
    s: Math.floor((diff % 60_000) / 1000),
  }
}

export default function CountdownTimer({
  resetAtHour = 23,
  variant = 'inline',
}: CountdownTimerProps) {
  const [t, setT] = useState({ h: 0, m: 0, s: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const tick = () => setT(getTimeUntil(resetAtHour))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [resetAtHour])

  if (!mounted) {
    return <span className="opacity-50">— —:—:—</span>
  }

  const pad = (n: number) => n.toString().padStart(2, '0')

  if (variant === 'hero') {
    return (
      <span className="font-mono timer-cell text-white">
        {pad(t.h)}<span className="opacity-50">:</span>{pad(t.m)}<span className="opacity-50">:</span>{pad(t.s)}
      </span>
    )
  }

  if (variant === 'block') {
    return (
      <div className="flex items-center gap-2">
        {[
          { label: 'HRS', val: pad(t.h) },
          { label: 'MIN', val: pad(t.m) },
          { label: 'SEC', val: pad(t.s) },
        ].map((c, i) => (
          <div key={i} className="flex flex-col items-center">
            <span className="font-display font-bold text-[1.6rem] timer-cell leading-none">{c.val}</span>
            <span className="font-display text-[0.55rem] tracking-[0.2em] text-white/50 mt-1 font-semibold">{c.label}</span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <span className="font-mono timer-cell">
      {pad(t.h)}:{pad(t.m)}:{pad(t.s)}
    </span>
  )
}
