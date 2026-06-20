'use client'

import { useEffect, useRef, useState } from 'react'
import { OffsetChart } from './Charts'
import { useCarbonHistory } from '@/lib/hooks/useCarbonHistory'
import { Skeleton } from '@/components/ui/skeleton'

// ── Sustainability Score ──────────────────────────────────────────────────────
export function SustainabilityScore() {
  const circleRef = useRef<SVGCircleElement>(null)

  useEffect(() => {
    const t = setTimeout(() => {
      if (!circleRef.current) return
      const circumference = 2 * Math.PI * 42
      const percent = 78
      circleRef.current.style.strokeDashoffset = String(circumference - (percent / 100) * circumference)
    }, 500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="glass-panel rounded-3xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display font-semibold text-white">Sustainability Score</h3>
      </div>
      <div className="flex items-center gap-6">
        {/* ring */}
        <div className="relative h-28 w-28 flex-shrink-0">
          <svg className="h-full w-full" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="sg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34a776" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
            <circle
              ref={circleRef}
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="url(#sg)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={String(2 * Math.PI * 42)}
              strokeDashoffset={String(2 * Math.PI * 42)}
              style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 1.5s cubic-bezier(.4,0,.2,1)' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-2xl font-bold text-white">78</span>
            <span className="text-[10px] uppercase tracking-wider text-white/40">Score</span>
          </div>
        </div>
        {/* bars */}
        <div className="flex-1 space-y-3">
          {[
            { label: 'Emissions Reduction', pct: 68, color: '#34a776' },
            { label: 'Renewable Adoption', pct: 82, color: '#22d3ee' },
            { label: 'Ecosystem Health', pct: 74, color: '#34d399' },
          ].map((b) => (
            <div key={b.label}>
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-white/60">{b.label}</span>
                <span style={{ color: b.color }} className="font-medium">{b.pct}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full" style={{ width: `${b.pct}%`, background: b.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Carbon Offset Progress ────────────────────────────────────────────────────
export function CarbonOffsetPanel() {
  const { loading } = useCarbonHistory()

  if (loading) {
    return (
      <div className="glass-panel rounded-3xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-3 w-16" />
        </div>
        <Skeleton className="h-44 w-full" />
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-12 rounded-2xl" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="glass-panel rounded-3xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display font-semibold text-white">Carbon Offset Progress</h3>
        <span className="text-xs font-medium text-green-400">+12.4% YoY</span>
      </div>
      <div className="relative h-44">
        <OffsetChart />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { icon: '🌳', v: '4.2 Gt', label: 'Forestry', color: '#34a776' },
          { icon: '💨', v: '5.8 Gt', label: 'Renewables', color: '#22d3ee' },
          { icon: '💧', v: '2.3 Gt', label: 'Blue Carbon', color: '#60a5fa' },
        ].map((c) => (
          <div
            key={c.label}
            className="rounded-2xl p-3 text-center"
            style={{ background: 'rgba(13,18,18,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <p className="mb-1 text-lg">{c.icon}</p>
            <p className="text-sm font-bold text-white">{c.v}</p>
            <p className="text-[10px] text-white/40">{c.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Net-Zero Timeline ─────────────────────────────────────────────────────────
const TARGET_PROGRESS = 43
const YEARS_REMAINING = 19

export function NetZeroTimeline() {
  const milestones = [
    { year: '2024', text: '50% emissions reduction achieved', color: '#34a776', done: true },
    { year: '2030', text: '75% renewable energy integration', color: '#22d3ee', done: true },
    { year: '2040', text: 'Carbon neutral operations', color: 'rgba(255,255,255,0.2)', done: false },
    { year: '2045', text: 'Full net-zero ecosystem', color: 'rgba(255,255,255,0.1)', done: false },
  ]

  const [progress, setProgress] = useState(0)
  const onTrack = TARGET_PROGRESS >= 40

  useEffect(() => {
    const t = setTimeout(() => setProgress(TARGET_PROGRESS), 200)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="glass-panel rounded-3xl p-6">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-display font-semibold text-white">Net-Zero Timeline</h3>
        <span
          className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
          style={
            onTrack
              ? { background: 'rgba(52,211,153,0.15)', color: '#34d399' }
              : { background: 'rgba(251,146,60,0.15)', color: '#fb923c' }
          }
        >
          {onTrack ? 'On track' : 'At risk'}
        </span>
      </div>

      {/* Progress headline */}
      <div className="mb-5">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-3xl font-bold text-white">{progress}%</span>
          <span className="text-sm text-white/50">to Net-Zero</span>
        </div>
        <p className="mt-1 text-xs text-white/40">{YEARS_REMAINING} years remaining · Target 2045</p>
      </div>

      <div className="relative pl-2">
        {/* base vertical line */}
        <div
          className="absolute bottom-2 top-2 overflow-hidden rounded-full"
          style={{ left: '15px', width: '2px', background: 'rgba(255,255,255,0.1)' }}
        >
          {/* animated filled portion */}
          <div
            className="absolute left-0 top-0 w-full rounded-full"
            style={{
              height: `${progress}%`,
              background: 'linear-gradient(to bottom, #34a776, #22d3ee)',
              transition: 'height 1.5s ease-out',
            }}
          />
        </div>
        <div className="space-y-5">
          {milestones.map((m) => (
            <div key={m.year} className="relative pl-6">
              <div
                className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2"
                style={{
                  background: m.done ? m.color : 'transparent',
                  borderColor: m.done ? m.color : 'rgba(255,255,255,0.25)',
                  boxShadow: m.done ? `0 0 10px ${m.color}88` : 'none',
                }}
              >
                {m.done && (
                  <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none" stroke="#0d2818" strokeWidth="4">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <p className="text-xs font-semibold" style={{ color: m.done ? m.color : 'rgba(255,255,255,0.3)' }}>
                {m.year}
              </p>
              <p className="text-sm" style={{ color: m.done ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.4)' }}>
                {m.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
