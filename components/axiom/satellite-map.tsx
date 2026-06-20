'use client'

import { useState } from 'react'
import { Maximize2, Radio, TreePine, Waves, Sun, Bird } from 'lucide-react'

type Marker = {
  id: string
  x: number
  y: number
  label: string
  region: string
  metric: string
  color: string
  kind: 'forest' | 'water' | 'energy' | 'wildlife'
}

const markers: Marker[] = [
  { id: 'm1', x: 22, y: 30, label: 'Northern Canopy', region: 'Primary rainforest', metric: 'Seq · 4.8 Mt/yr', color: '#7fdfff', kind: 'forest' },
  { id: 'm2', x: 46, y: 52, label: 'Delta Wetlands', region: 'Tidal mangrove basin', metric: 'Blue carbon · 1.2 Mt', color: '#ffd166', kind: 'water' },
  { id: 'm3', x: 70, y: 22, label: 'Agro Corridor', region: 'Regenerative farmland', metric: 'Soil C · +12%', color: '#7fdfff', kind: 'forest' },
  { id: 'm4', x: 78, y: 70, label: 'Coastal Reef', region: 'Estuary monitoring', metric: 'Health · 94 / 100', color: '#ffd166', kind: 'water' },
  { id: 'm5', x: 34, y: 74, label: 'Migration Path', region: 'Avian corridor', metric: '1,284 species', color: '#7fdfff', kind: 'wildlife' },
]

const legend = [
  { icon: TreePine, label: 'Sequestration', color: '#7fdfff' },
  { icon: Waves, label: 'Blue carbon', color: '#ffd166' },
  { icon: Sun, label: 'Renewables', color: '#f7f5ef' },
  { icon: Bird, label: 'Biodiversity', color: '#9ad7c0' },
]

export function SatelliteMap() {
  const [active, setActive] = useState<Marker>(markers[1])

  return (
    <section className="glass overflow-hidden rise" style={{ animationDelay: '.08s' }}>
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 px-5 pt-5 md:px-7 md:pt-6">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-ice">
            <Radio className="h-3.5 w-3.5" strokeWidth={2.2} />
            Satellite Intelligence
          </div>
          <h1 className="mt-2 font-display text-3xl font-600 leading-[1.05] text-ivory text-balance md:text-[42px]">
            The planet, observed
            <span className="text-ivory-faint"> in real time.</span>
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-2 glass-pill px-3.5 py-2 text-[12px] font-medium text-ivory">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ice opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ice" />
            </span>
            148 stations live
          </span>
          <button
            aria-label="Expand map"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-ivory-dim ring-1 ring-ice/15 transition-colors hover:bg-white/10 hover:text-ivory"
          >
            <Maximize2 className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Map canvas */}
      <div className="px-5 pb-5 pt-4 md:px-7 md:pb-7">
        <div
          className="relative overflow-hidden rounded-2xl ring-1 ring-ice/20"
          style={{ aspectRatio: '16 / 9' }}
        >
          <img
            src="/satellite-terrain.webp"
            alt="High-resolution satellite imagery of a river delta, rainforest, wetlands and coastline"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* tone + vignette to seat overlays */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(120% 90% at 50% 30%, transparent 40%, rgba(9,26,36,0.55) 100%), linear-gradient(180deg, rgba(9,26,36,0.25), rgba(9,26,36,0.05) 30%, rgba(9,26,36,0.45))',
            }}
          />
          <div className="scan-line" />

          {/* graticule */}
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <g stroke="rgba(127,223,255,0.12)" strokeWidth="0.15" fill="none">
              <path d="M0 25 H100 M0 50 H100 M0 75 H100" />
              <path d="M25 0 V100 M50 0 V100 M75 0 V100" />
            </g>
            {/* connection arcs */}
            <g fill="none" stroke="rgba(127,223,255,0.45)" strokeWidth="0.25" strokeDasharray="1 1.4">
              <path d="M22 30 Q34 40 46 52" />
              <path d="M46 52 Q60 36 70 22" />
              <path d="M46 52 Q64 60 78 70" />
              <path d="M22 30 Q26 54 34 74" />
            </g>
          </svg>

          {/* markers */}
          {markers.map((m) => {
            const isActive = active.id === m.id
            return (
              <button
                key={m.id}
                onClick={() => setActive(m)}
                aria-label={m.label}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${m.x}%`, top: `${m.y}%` }}
              >
                <span className="relative flex h-4 w-4 items-center justify-center">
                  {isActive && (
                    <span
                      className="absolute inline-flex h-8 w-8 animate-ping rounded-full opacity-50"
                      style={{ background: m.color }}
                    />
                  )}
                  <span
                    className="relative inline-flex h-3.5 w-3.5 rounded-full ring-2 ring-navy transition-transform"
                    style={{ background: m.color, transform: isActive ? 'scale(1.25)' : 'scale(1)' }}
                  />
                </span>
              </button>
            )
          })}

          {/* legend */}
          <div className="absolute left-3 top-3 hidden flex-wrap gap-1.5 sm:flex">
            {legend.map((l) => (
              <span
                key={l.label}
                className="flex items-center gap-1.5 rounded-full bg-navy/65 px-2.5 py-1 text-[11px] font-medium text-ivory-dim ring-1 ring-ice/15 backdrop-blur"
              >
                <l.icon className="h-3 w-3" style={{ color: l.color }} strokeWidth={2.4} />
                {l.label}
              </span>
            ))}
          </div>

          {/* selected region card */}
          <div className="absolute bottom-3 right-3 hidden w-[210px] glass-2 p-3.5 sm:block md:w-[238px]">
            <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-ice">Selected region</div>
            <div className="mt-1.5 font-display text-[17px] font-600 text-ivory">{active.label}</div>
            <div className="text-[12px] text-ivory-faint">{active.region}</div>
            <div className="my-2.5 hairline" />
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-ivory-faint">Live signal</span>
              <span className="font-600 text-ivory" style={{ color: active.color }}>
                {active.metric}
              </span>
            </div>
          </div>

          {/* coords */}
          <div className="absolute bottom-3 left-3 rounded-lg bg-navy/60 px-2.5 py-1.5 font-mono text-[11px] text-ivory-faint ring-1 ring-ice/12 backdrop-blur">
            03°S · 060°W · z14
          </div>
        </div>

        {/* mobile selected region */}
        <div className="mt-4 flex items-center justify-between glass-2 px-4 py-3 sm:hidden">
          <div>
            <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-ice">Selected region</div>
            <div className="mt-0.5 font-display text-[15px] font-600 text-ivory">{active.label}</div>
          </div>
          <span className="font-600 text-[13px]" style={{ color: active.color }}>
            {active.metric}
          </span>
        </div>

        {/* under-map metrics */}
        <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
          {[
            { v: '342', l: 'Reforestation projects', t: '+18 wk' },
            { v: '1,204', l: 'Renewable sites', s: '88 nations' },
            { v: '17.8M', l: 'Protected km²', t: 'secured' },
            { v: '9,482', l: 'Monitoring stations', s: '98.3% uptime' },
          ].map((s) => (
            <div key={s.l}>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[30px] font-600 leading-none tracking-tight text-ivory">{s.v}</span>
                {s.t && (
                  <span className="rounded-full bg-ice/12 px-2 py-0.5 text-[11px] font-600 text-ice ring-1 ring-ice/25">
                    {s.t}
                  </span>
                )}
              </div>
              <div className="mt-1.5 text-[12px] text-ivory-faint">
                {s.l}
                {s.s ? ` · ${s.s}` : ''}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
