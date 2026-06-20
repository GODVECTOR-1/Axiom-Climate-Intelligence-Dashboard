'use client'

import { useState } from 'react'
import {
  CarbonTrendChart,
  BiodiversityChart,
  RenewableChart,
  ForestChart,
  WaterChart,
} from './Charts'

// ── Air Quality List ──────────────────────────────────────────────────────────
const airData = [
  { region: 'Nordic Regions', pm: 'PM2.5: 4.2 µg/m³', aqi: 28, color: '#34d399' },
  { region: 'Amazon Basin', pm: 'PM2.5: 12.8 µg/m³', aqi: 54, color: '#34a776' },
  { region: 'South Asia', pm: 'PM2.5: 48.3 µg/m³', aqi: 142, color: '#facc15' },
  { region: 'Pacific Coast', pm: 'PM2.5: 7.1 µg/m³', aqi: 38, color: '#22d3ee' },
]

function AirQualityPanel() {
  return (
    <div className="glass-panel rounded-3xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display font-semibold text-white">Air Quality Index</h3>
        <span className="text-xs font-medium text-cyan-400">Live</span>
      </div>
      <div className="space-y-3">
        {airData.map((d) => (
          <div
            key={d.region}
            className="flex items-center justify-between rounded-2xl p-3"
            style={{ background: 'rgba(13,18,18,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-2 rounded-full" style={{ background: d.color }} />
              <div>
                <p className="text-sm font-medium text-white">{d.region}</p>
                <p className="text-xs text-white/40">{d.pm}</p>
              </div>
            </div>
            <span className="font-display text-lg font-bold" style={{ color: d.color }}>
              {d.aqi}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── 4-chart bottom row ────────────────────────────────────────────────────────
export function BottomCharts() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {/* Carbon Reduction Trends */}
      <div className="glass-panel rounded-3xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display font-semibold text-white">Carbon Reduction Trends</h3>
        </div>
        <div className="relative h-48">
          <CarbonTrendChart />
        </div>
      </div>

      {/* Biodiversity Radar */}
      <div className="glass-panel rounded-3xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display font-semibold text-white">Biodiversity Health</h3>
          <span className="text-xs font-medium text-emerald-400">Index 87.4</span>
        </div>
        <div className="relative h-48">
          <BiodiversityChart />
        </div>
      </div>

      {/* Renewable Energy Mix */}
      <div className="glass-panel rounded-3xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display font-semibold text-white">Renewable Energy Mix</h3>
          <span className="text-xs font-medium text-cyan-400">8,420 TWh</span>
        </div>
        <div className="relative h-48">
          <RenewableChart />
        </div>
      </div>

      {/* Air Quality */}
      <AirQualityPanel />
    </div>
  )
}

// ── Detail section row ────────────────────────────────────────────────────────
export function DetailSection() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {/* Forest Coverage */}
      <div className="glass-panel rounded-3xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display font-semibold text-white">Forest Coverage Analytics</h3>
        </div>
        <div className="relative mb-4 h-40">
          <ForestChart />
        </div>
        <div className="flex justify-between text-sm">
          <div>
            <p className="text-xs text-white/40">Total Forest Area</p>
            <p className="font-semibold text-white">4.06B hectares</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-white/40">Annual Gain</p>
            <p className="font-semibold text-green-400">+4.7M hectares</p>
          </div>
        </div>
      </div>

      {/* Water Conservation */}
      <div className="glass-panel rounded-3xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display font-semibold text-white">Water Conservation</h3>
        </div>
        <div className="mb-4 grid grid-cols-2 gap-4">
          {[
            { v: '2,840', label: 'Billion m³ saved', color: 'text-white' },
            { v: '92%', label: 'Efficiency', color: 'text-cyan-400' },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-4 text-center"
              style={{ background: 'rgba(13,18,18,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <p className={`font-display text-2xl font-bold ${s.color}`}>{s.v}</p>
              <p className="text-xs text-white/40">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="relative h-24">
          <WaterChart />
        </div>
      </div>

      {/* Wildlife Population */}
      <div className="glass-panel rounded-3xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display font-semibold text-white">Wildlife Population</h3>
        </div>
        <div className="space-y-4">
          {[
            { label: 'Migratory Birds', pct: 78, delta: '+14.2%', color: '#34d399', from: '#10b981', to: '#34a776' },
            { label: 'Marine Species', pct: 64, delta: '+6.8%', color: '#22d3ee', from: '#06b6d4', to: '#34a776' },
            { label: 'Large Mammals', pct: 52, delta: '+3.1%', color: '#34a776', from: '#22c55e', to: '#34d399' },
            { label: 'Pollinators', pct: 71, delta: '+9.4%', color: '#facc15', from: '#eab308', to: '#34a776' },
          ].map((w) => (
            <div key={w.label}>
              <div className="mb-2 flex justify-between text-xs">
                <span className="text-white/70">{w.label}</span>
                <span style={{ color: w.color }} className="font-medium">{w.delta}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${w.pct}%`,
                    background: `linear-gradient(to right, ${w.from}, ${w.to})`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Climate Risk Assessment ───────────────────────────────────────────────────
const risks = [
  { region: 'Southeast Asia', desc: 'Flooding & coastal erosion', pct: 92, level: 'CRITICAL', color: '#f87171', border: '#f87171' },
  { region: 'Mediterranean', desc: 'Drought & wildfire risk', pct: 78, level: 'HIGH', color: '#fb923c', border: '#fb923c' },
  { region: 'Sub-Saharan Africa', desc: 'Water scarcity', pct: 65, level: 'ELEVATED', color: '#facc15', border: '#facc15' },
  { region: 'Amazon Basin', desc: 'Deforestation pressure', pct: 48, level: 'MODERATE', color: '#34a776', border: '#34a776' },
]

const RISK_FILTERS = [
  { key: 'all', label: 'All Regions' },
  { key: 'high', label: 'High Risk' },
  { key: 'critical', label: 'Critical' },
] as const

type RiskFilter = (typeof RISK_FILTERS)[number]['key']

export function ClimateRiskPanel() {
  const [activeFilter, setActiveFilter] = useState<RiskFilter>('all')

  const filtered = risks.filter((r) => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'high') return r.level === 'HIGH' || r.level === 'ELEVATED'
    if (activeFilter === 'critical') return r.level === 'CRITICAL'
    return true
  })

  return (
    <div className="glass-panel mb-8 rounded-3xl p-6">
      <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">
            Climate Risk Assessment{' '}
            <span className="text-white/40">({filtered.length})</span>
          </h3>
          <p className="text-sm text-white/40">Regional risk indicators based on predictive modeling</p>
        </div>
        <div className="flex gap-2">
          {RISK_FILTERS.map((f) => {
            const active = activeFilter === f.key
            return (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className="rounded-xl px-3 py-1.5 text-xs transition-colors"
                style={
                  active
                    ? {
                        background: 'rgba(52,167,118,0.15)',
                        border: '1px solid rgba(52,167,118,0.3)',
                        color: '#34d399',
                      }
                    : {
                        background: 'rgba(13,18,18,0.5)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        color: 'rgba(255,255,255,0.7)',
                      }
                }
              >
                {f.label}
              </button>
            )
          })}
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className="flex items-center justify-center py-12 text-sm text-white/40">
          No regions match this filter
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 transition-all duration-300 md:grid-cols-2 lg:grid-cols-4">
          {filtered.map((r) => (
            <div
              key={r.region}
              className="rounded-2xl p-4 transition-all duration-300"
              style={{
                background: 'rgba(13,18,18,0.5)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderLeft: `2px solid ${r.border}`,
              }}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-white">{r.region}</span>
                <span
                  className="rounded px-2 py-0.5 text-[10px] font-semibold"
                  style={{ background: `${r.color}22`, color: r.color }}
                >
                  {r.level}
                </span>
              </div>
              <p className="mb-2 text-xs text-white/50">{r.desc}</p>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full" style={{ width: `${r.pct}%`, background: r.color }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
