'use client'

import { TreePine, Waves, Wind, Bird } from 'lucide-react'

const signals = [
  { icon: TreePine, label: 'Forest cover', value: '94.2%', delta: '+0.8', pct: 94, accent: '#7fdfff' },
  { icon: Waves, label: 'Wetland health', value: '88 / 100', delta: '+3.1', pct: 88, accent: '#ffd166' },
  { icon: Wind, label: 'Clean energy', value: '67.5%', delta: '+5.4', pct: 67, accent: '#7fdfff' },
  { icon: Bird, label: 'Species index', value: '1,284', delta: '+42', pct: 81, accent: '#9ad7c0' },
]

export function SignalsPanel() {
  return (
    <section className="glass-panel rounded-3xl p-5 md:p-6 rise" style={{ animationDelay: '.22s' }}>
      <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-ice">Ecosystem Signals</div>
      <div className="mt-4 space-y-4">
        {signals.map((s) => (
          <div key={s.label}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{ background: `${s.accent}1f` }}
                >
                  <s.icon className="h-4 w-4" style={{ color: s.accent }} strokeWidth={2.2} />
                </span>
                <span className="text-[13px] text-ivory-dim">{s.label}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[15px] font-600 text-ivory">{s.value}</span>
                <span className="text-[11px] font-600 text-ice">{s.delta}</span>
              </div>
            </div>
            <div className="mt-2 bar-track">
              <div className="bar-fill" style={{ width: `${s.pct}%`, background: s.accent }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
