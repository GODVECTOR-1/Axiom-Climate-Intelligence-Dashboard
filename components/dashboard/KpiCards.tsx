'use client'

import { useClimateMetrics } from '@/lib/hooks/useClimateMetrics'
import type { ClimateMetric } from '@/lib/types'
import { Skeleton } from '@/components/ui/skeleton'

const kpis = [
  {
    label: 'CO₂ Emissions',
    value: '36.8',
    unit: 'Gt',
    delta: '-2.4%',
    deltaLabel: 'vs last year',
    deltaColor: '#34a776',
    up: false,
    trend: [39.1, 38.7, 38.2, 37.9, 37.5, 37.1, 36.8],
  },
  {
    label: 'Carbon Offset',
    value: '12.3',
    unit: 'Gt',
    delta: '+8.1%',
    deltaLabel: 'vs last year',
    deltaColor: '#34d399',
    up: true,
    trend: [8.2, 9.1, 10.2, 10.9, 11.4, 11.8, 12.3],
  },
  {
    label: 'Forest Coverage',
    value: '31.2',
    unit: '%',
    delta: '+0.3%',
    deltaLabel: 'reforestation',
    deltaColor: '#34a776',
    up: true,
    trend: [30.7, 30.8, 30.9, 31.0, 31.0, 31.1, 31.2],
  },
  {
    label: 'Renewable Energy',
    value: '38.7',
    unit: '%',
    delta: '+4.2%',
    deltaLabel: 'capacity',
    deltaColor: '#22d3ee',
    up: true,
    trend: [35.2, 36.0, 36.8, 37.1, 37.9, 38.3, 38.7],
  },
  {
    label: 'Air Quality Index',
    value: '42',
    unit: 'AQI',
    delta: 'Good',
    deltaLabel: 'global avg',
    deltaColor: '#34d399',
    up: null,
    trend: [48, 45, 43, 44, 42, 41, 42],
  },
  {
    label: 'Biodiversity',
    value: '87.4',
    unit: '/100',
    delta: '+1.2%',
    deltaLabel: 'health index',
    deltaColor: '#34d399',
    up: true,
    trend: [85.2, 85.8, 86.1, 86.5, 86.9, 87.1, 87.4],
  },
]

const SPARK_W = 100
const SPARK_H = 40

function Sparkline({ data, color, id }: { data: number[]; color: string; id: string }) {
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const pad = 4

  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * SPARK_W
    const y = pad + (1 - (v - min) / range) * (SPARK_H - pad * 2)
    return [x, y] as const
  })

  const linePath = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const fillPath = `${linePath} L${SPARK_W},${SPARK_H} L0,${SPARK_H} Z`

  return (
    <svg
      viewBox={`0 0 ${SPARK_W} ${SPARK_H}`}
      preserveAspectRatio="none"
      className="h-10 w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fillPath} fill={`url(#spark-${id})`} />
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

/** Maps a live metric row onto the KPI display values, keyed by card label. */
export function liveValueFor(label: string, m: ClimateMetric | null): string | undefined {
  if (!m) return undefined
  switch (label) {
    case 'CO₂ Emissions':
      return String(m.co2_emissions_gt)
    case 'Carbon Offset':
      return String(m.carbon_offset_gt)
    case 'Forest Coverage':
      return String(m.forest_coverage_pct)
    case 'Renewable Energy':
      return String(m.renewable_energy_pct)
    case 'Air Quality Index':
      return String(m.air_quality_index)
    case 'Biodiversity':
      return String(m.biodiversity_score)
    default:
      return undefined
  }
}

export function KpiCards() {
  const { data, loading } = useClimateMetrics()

  if (loading) {
    return (
      <section className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="glass-panel flex flex-col rounded-3xl p-5">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="mt-2 h-8 w-28" />
            <Skeleton className="mt-2 h-2 w-16" />
            <Skeleton className="mt-3 h-10 w-full" />
          </div>
        ))}
      </section>
    )
  }

  return (
    <section className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
      {kpis.map((k, i) => (
        <div
          key={k.label}
          className="glass-panel group flex flex-col rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-white/40">{k.label}</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-white">
              {liveValueFor(k.label, data) ?? k.value}
            </span>
            <span className="text-sm text-white/50">{k.unit}</span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-xs">
            {k.up !== null && <span style={{ color: k.deltaColor }}>{k.up ? '↑' : '↓'}</span>}
            <span style={{ color: k.deltaColor }} className="font-medium">
              {k.delta}
            </span>
            <span className="text-white/40">{k.deltaLabel}</span>
          </div>
          <div className="mt-3 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
            <Sparkline data={k.trend} color={k.deltaColor} id={String(i)} />
          </div>
        </div>
      ))}
    </section>
  )
}
