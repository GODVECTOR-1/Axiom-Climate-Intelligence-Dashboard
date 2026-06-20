'use client'

import { ArrowUpRight, TrendingDown } from 'lucide-react'
import { useCarbonHistory } from '@/lib/hooks/useCarbonHistory'
import { Skeleton } from '@/components/ui/skeleton'

const fallbackBars = [
  { m: 'J', v: 52 },
  { m: 'F', v: 48 },
  { m: 'M', v: 60 },
  { m: 'A', v: 55 },
  { m: 'M', v: 68 },
  { m: 'J', v: 74 },
  { m: 'J', v: 71 },
  { m: 'A', v: 83 },
  { m: 'S', v: 79 },
  { m: 'O', v: 92 },
  { m: 'N', v: 88 },
  { m: 'D', v: 100 },
]

export function CarbonPanel() {
  const { data, loading } = useCarbonHistory()

  if (loading) {
    return (
      <section className="glass-panel rounded-3xl p-5 md:p-6">
        <Skeleton className="h-11 w-32" />
        <div className="mt-6 grid grid-cols-12 items-end gap-1.5" style={{ height: '128px' }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton
              key={i}
              className="w-full rounded-t-md"
              style={{ height: `${35 + ((i * 17) % 60)}%` }}
            />
          ))}
        </div>
        <div className="my-5 hairline" />
        <div className="grid grid-cols-2 gap-4">
          <Skeleton className="h-12" />
          <Skeleton className="h-12" />
        </div>
      </section>
    )
  }

  // Normalize carbon offset to 0–100 for bar heights; fall back to static bars.
  const bars = data.length
    ? (() => {
        const max = Math.max(...data.map((d) => d.offset_gt)) || 1
        return data.map((d) => ({
          m: d.month.slice(0, 1),
          v: Math.round((d.offset_gt / max) * 100),
        }))
      })()
    : fallbackBars

  return (
    <section className="glass-panel rounded-3xl p-5 md:p-6 rise" style={{ animationDelay: '.16s' }}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-ice">Carbon Captured</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-[44px] font-700 leading-none tracking-tight text-ivory">28.4</span>
            <span className="text-[15px] text-ivory-faint">Mt CO₂e</span>
          </div>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-ice/12 px-2.5 py-1 text-[12px] font-600 text-ice ring-1 ring-ice/25">
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
          +14.2%
        </span>
      </div>

      {/* bar chart */}
      <div className="mt-6 grid grid-cols-12 items-end gap-1.5" style={{ height: '128px' }}>
        {bars.map((b, i) => (
          <div key={i} className="flex h-full flex-col items-center justify-end gap-2">
            <div
              className="w-full rounded-t-md transition-all"
              style={{
                height: `${b.v}%`,
                background:
                  i === bars.length - 1
                    ? 'linear-gradient(180deg, #ffd166, #e0ad3d)'
                    : 'linear-gradient(180deg, rgba(127,223,255,0.85), rgba(127,223,255,0.28))',
              }}
            />
            <span className="text-[9px] text-ivory-faint">{b.m}</span>
          </div>
        ))}
      </div>

      <div className="my-5 hairline" />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-[12px] text-ivory-faint">
            <TrendingDown className="h-3.5 w-3.5 text-ice" strokeWidth={2.2} />
            Net emissions
          </div>
          <div className="mt-1 font-display text-[20px] font-600 text-ivory">−6.1 Mt</div>
        </div>
        <div>
          <div className="text-[12px] text-ivory-faint">2030 target</div>
          <div className="mt-1.5 bar-track">
            <div className="bar-fill" style={{ width: '72%', background: 'linear-gradient(90deg,#7fdfff,#ffd166)' }} />
          </div>
          <div className="mt-1.5 text-[11px] text-ivory-faint">72% to net-zero</div>
        </div>
      </div>
    </section>
  )
}
