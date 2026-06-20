'use client'

import { useState } from 'react'
import { Flame } from 'lucide-react'

type Risk = 'EXTREME' | 'SEVERE' | 'HIGH' | 'MODERATE' | 'LOW'

interface HeatwaveCountry {
  flag: string
  country: string
  region: string
  maxTemp: number
  anomaly: number
  days: number
  risk: Risk
  trend: number[]
  color: string
}

const heatwaveCountries: HeatwaveCountry[] = [
  { flag: '🇮🇳', country: 'India', region: 'South Asia', maxTemp: 52.3, anomaly: 6.8, days: 38, risk: 'EXTREME', trend: [44, 46, 47, 49, 50, 51, 52.3], color: '#ff3b30' },
  { flag: '🇵🇰', country: 'Pakistan', region: 'South Asia', maxTemp: 51.1, anomaly: 7.2, days: 42, risk: 'EXTREME', trend: [43, 45, 47, 48, 50, 50.5, 51.1], color: '#ff3b30' },
  { flag: '🇸🇦', country: 'Saudi Arabia', region: 'Middle East', maxTemp: 49.8, anomaly: 5.1, days: 61, risk: 'SEVERE', trend: [45, 46, 47, 47.5, 48, 49, 49.8], color: '#ff6b35' },
  { flag: '🇪🇸', country: 'Spain', region: 'Southern Europe', maxTemp: 46.2, anomaly: 4.3, days: 19, risk: 'SEVERE', trend: [38, 40, 41, 43, 44, 45, 46.2], color: '#ff6b35' },
  { flag: '🇮🇹', country: 'Italy', region: 'Southern Europe', maxTemp: 44.7, anomaly: 3.9, days: 14, risk: 'HIGH', trend: [37, 39, 40, 41, 42, 43.5, 44.7], color: '#ff9500' },
  { flag: '🇺🇸', country: 'United States', region: 'North America', maxTemp: 48.1, anomaly: 5.6, days: 22, risk: 'HIGH', trend: [40, 42, 44, 45, 46, 47, 48.1], color: '#ff9500' },
  { flag: '🇨🇳', country: 'China', region: 'East Asia', maxTemp: 43.2, anomaly: 3.2, days: 17, risk: 'HIGH', trend: [36, 38, 39, 40, 41, 42, 43.2], color: '#ff9500' },
  { flag: '🇲🇦', country: 'Morocco', region: 'North Africa', maxTemp: 47.6, anomaly: 4.8, days: 28, risk: 'SEVERE', trend: [41, 42, 44, 45, 46, 46.8, 47.6], color: '#ff6b35' },
  { flag: '🇬🇷', country: 'Greece', region: 'Southern Europe', maxTemp: 43.8, anomaly: 3.5, days: 11, risk: 'MODERATE', trend: [36, 38, 39, 40, 41, 42.5, 43.8], color: '#ffcc00' },
  { flag: '🇦🇺', country: 'Australia', region: 'Oceania', maxTemp: 41.2, anomaly: 2.8, days: 8, risk: 'MODERATE', trend: [35, 36, 37, 38, 39, 40, 41.2], color: '#ffcc00' },
  { flag: '🇧🇷', country: 'Brazil', region: 'South America', maxTemp: 39.4, anomaly: 2.1, days: 6, risk: 'LOW', trend: [34, 35, 36, 37, 37.5, 38.5, 39.4], color: '#34a776' },
  { flag: '🇩🇪', country: 'Germany', region: 'Central Europe', maxTemp: 38.1, anomaly: 1.9, days: 4, risk: 'LOW', trend: [32, 33, 34, 35, 36, 37, 38.1], color: '#34a776' },
]

const globalStats = {
  avgAnomalyC: 4.2,
  countriesAffected: 47,
  populationAtRisk: '2.1B',
  economicLoss: '$340B',
  recordsBroken: 1284,
  heatDeaths2024: '68,400',
}

const RISK_ORDER: Record<Risk, number> = { EXTREME: 5, SEVERE: 4, HIGH: 3, MODERATE: 2, LOW: 1 }

const RISK_STYLE: Record<Risk, { color: string }> = {
  EXTREME: { color: '#ff3b30' },
  SEVERE: { color: '#ff6b35' },
  HIGH: { color: '#ff9500' },
  MODERATE: { color: '#ffcc00' },
  LOW: { color: '#34a776' },
}

const KPI_CARDS = [
  { label: 'Avg. Anomaly', value: `+${globalStats.avgAnomalyC}°C`, color: '#ff6b35' },
  { label: 'Nations Affected', value: `${globalStats.countriesAffected}`, color: '#ff9500' },
  { label: 'Population at Risk', value: globalStats.populationAtRisk, color: '#ff3b30' },
  { label: 'Economic Loss', value: globalStats.economicLoss, color: '#ffcc00' },
  { label: 'Records Broken', value: globalStats.recordsBroken.toLocaleString(), color: '#ff6b35' },
  { label: 'Heat Deaths 2024', value: globalStats.heatDeaths2024, color: '#ff3b30' },
]

const RISK_LEVELS: { label: Risk; color: string }[] = [
  { label: 'EXTREME', color: '#ff3b30' },
  { label: 'SEVERE', color: '#ff6b35' },
  { label: 'HIGH', color: '#ff9500' },
  { label: 'MODERATE', color: '#ffcc00' },
  { label: 'LOW', color: '#34a776' },
]

type SortKey = 'maxTemp' | 'anomaly' | 'days' | 'risk'

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'maxTemp', label: 'Peak Temp' },
  { key: 'anomaly', label: 'Anomaly' },
  { key: 'days', label: 'Heat Days' },
  { key: 'risk', label: 'Risk' },
]

function RiskPill({ risk }: { risk: Risk }) {
  const c = RISK_STYLE[risk].color
  return (
    <span
      className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase"
      style={{ background: `${c}26`, color: c, border: `1px solid ${c}4d` }}
    >
      {risk}
    </span>
  )
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * 60
      const y = 24 - ((v - min) / range) * 22 - 1
      return `${x.toFixed(2)},${y.toFixed(2)}`
    })
    .join(' ')
  return (
    <svg width="60" height="24" viewBox="0 0 60 24" preserveAspectRatio="none" aria-hidden="true">
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const REGION_GROUPS: { title: string; countries: string[] }[] = [
  { title: 'South Asia', countries: ['India', 'Pakistan'] },
  { title: 'Middle East', countries: ['Saudi Arabia', 'Morocco'] },
  { title: 'Southern Europe', countries: ['Spain', 'Italy', 'Greece'] },
  { title: 'North America + Other', countries: ['United States', 'China', 'Australia', 'Brazil', 'Germany'] },
]

export function HeatwaveAnalytics() {
  const [sortKey, setSortKey] = useState<SortKey>('maxTemp')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const handleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))
    } else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const sorted = [...heatwaveCountries].sort((a, b) => {
    const dir = sortDir === 'desc' ? -1 : 1
    if (sortKey === 'risk') return (RISK_ORDER[a.risk] - RISK_ORDER[b.risk]) * dir
    return (a[sortKey] - b[sortKey]) * dir
  })

  return (
    <div className="glass-panel rounded-3xl p-6">
      {/* ── SECTION A: Header ─────────────────────────────────── */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <div className="flex items-center gap-2">
            <Flame className="h-6 w-6" style={{ color: '#ff6b35' }} />
            <span className="text-[11px] uppercase tracking-[0.18em]" style={{ color: '#ff9500' }}>
              Heatwave Analytics
            </span>
          </div>
          <h2 className="font-display mt-2 text-2xl font-bold text-white">Global Heat Crisis Monitor</h2>
          <p className="text-sm text-white/50">
            Real-time tracking of extreme heat events across 47 nations — 2024 season
          </p>
        </div>
        <span
          className="inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
          style={{ background: 'rgba(255,59,48,0.15)', border: '1px solid rgba(255,59,48,0.3)', color: '#ff3b30' }}
        >
          <span className="inline-flex h-2 w-2 animate-pulse rounded-full" style={{ background: '#ff3b30' }} />
          SEASON ACTIVE
        </span>
      </div>

      {/* ── SECTION B: Global KPI Strip ───────────────────────── */}
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {KPI_CARDS.map((k) => (
          <div
            key={k.label}
            className="rounded-2xl p-4"
            style={{ background: 'rgba(13,18,18,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <p className="font-display text-2xl font-bold" style={{ color: k.color }}>
              {k.value}
            </p>
            <p className="mt-1 text-xs text-white/40">{k.label}</p>
          </div>
        ))}
      </div>

      {/* ── SECTION C: Risk Level Legend Bar ──────────────────── */}
      <div className="mt-6 flex items-end gap-2">
        {RISK_LEVELS.map((r) => (
          <div key={r.label} className="flex-1">
            <div className="h-2 rounded-full" style={{ background: r.color }} />
            <p className="mt-1 text-center text-[10px] text-white/50">{r.label}</p>
          </div>
        ))}
      </div>

      {/* ── SECTION D: Country Heatwave Table ─────────────────── */}
      <div className="mt-6 flex items-center justify-end gap-2">
        <span className="text-xs text-white/40">Sort by:</span>
        {SORT_OPTIONS.map((o) => {
          const active = sortKey === o.key
          return (
            <button
              key={o.key}
              onClick={() => handleSort(o.key)}
              className="rounded-lg px-2.5 py-1 text-xs transition-colors"
              style={
                active
                  ? { background: 'rgba(255,149,0,0.1)', border: '1px solid rgba(255,149,0,0.3)', color: '#ff9500' }
                  : { background: 'rgba(13,18,18,0.5)', border: '1px solid rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.6)' }
              }
            >
              {o.label}
              {active && <span className="ml-1">{sortDir === 'desc' ? '↓' : '↑'}</span>}
            </button>
          )
        })}
      </div>

      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-white/40">
              <th className="pb-3 font-medium">Country</th>
              <th className="pb-3 font-medium">Region</th>
              <th className="pb-3 font-medium">Peak Temp</th>
              <th className="pb-3 font-medium">Anomaly</th>
              <th className="pb-3 font-medium">Heat Days</th>
              <th className="pb-3 font-medium">7-Day Trend</th>
              <th className="pb-3 font-medium">Risk Level</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((c) => (
              <tr key={c.country} className="border-t border-white/[0.05] transition-colors hover:bg-white/[0.03]">
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{c.flag}</span>
                    <span className="text-sm font-medium text-white">{c.country}</span>
                  </div>
                </td>
                <td className="py-3 text-xs text-white/50">{c.region}</td>
                <td className="py-3">
                  <span className="font-mono text-sm" style={{ color: c.color }}>
                    {c.maxTemp.toFixed(1)}
                  </span>
                  <span className="text-white/40"> °C</span>
                </td>
                <td className="py-3">
                  <span className="text-sm font-semibold" style={{ color: c.color }}>
                    +{c.anomaly.toFixed(1)}°C
                  </span>
                </td>
                <td className="py-3 text-sm text-white/70">
                  {c.days} <span className="text-white/40">days</span>
                </td>
                <td className="py-3">
                  <Sparkline data={c.trend} color={c.color} />
                </td>
                <td className="py-3">
                  <RiskPill risk={c.risk} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── SECTION E: Regional Summary Cards ─────────────────── */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {REGION_GROUPS.map((g) => {
          const members = heatwaveCountries.filter((c) => g.countries.includes(c.country))
          const peak = members.reduce((a, b) => (b.maxTemp > a.maxTemp ? b : a), members[0])
          const mostSevere = members.reduce((a, b) => (RISK_ORDER[b.risk] > RISK_ORDER[a.risk] ? b : a), members[0])
          return (
            <div
              key={g.title}
              className="flex flex-col rounded-2xl p-4"
              style={{ background: 'rgba(13,18,18,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <p className="text-xs uppercase tracking-wider text-white/40">{g.title}</p>
              <p className="font-display mt-1 text-3xl font-bold" style={{ color: peak.color }}>
                {peak.maxTemp.toFixed(1)}
              </p>
              <p className="text-sm text-white/40">°C peak</p>
              <div className="mt-3 flex flex-col gap-1">
                {members.map((m) => (
                  <span key={m.country} className="flex items-center gap-1.5 text-xs text-white/60">
                    <span>{m.flag}</span>
                    {m.country}
                  </span>
                ))}
              </div>
              <div className="mt-3">
                <RiskPill risk={mostSevere.risk} />
              </div>
            </div>
          )
        })}
      </div>

      {/* ── SECTION F: Heat Trend Insight Bar ─────────────────── */}
      <div
        className="mt-6 flex flex-col items-start gap-4 rounded-2xl p-4 md:flex-row md:items-center"
        style={{ background: 'rgba(9,26,36,0.55)', border: '1px solid rgba(255,107,53,0.18)' }}
      >
        <Flame className="h-8 w-8 shrink-0" style={{ color: '#ff6b35' }} />
        <p className="flex-1 text-sm leading-relaxed text-white/70">
          2024 marks the 3rd consecutive year of record-breaking heat. Global average temperature anomaly of +4.2°C
          exceeds the 2015 Paris Agreement warning threshold by 2.2°C.
        </p>
        <span
          className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider"
          style={{ background: 'rgba(255,59,48,0.15)', border: '1px solid rgba(255,59,48,0.3)', color: '#ff3b30' }}
        >
          Critical Threshold Exceeded
        </span>
      </div>
    </div>
  )
}
