'use client'

import { useState, useMemo } from 'react'
import { Download, ArrowUp, ArrowDown, ChevronUp, ChevronDown } from 'lucide-react'

interface Country {
  flag: string
  name: string
  co2: number
  renewable: number
  forest: number
  score: number
  trend: 'up' | 'down'
}

const countries: Country[] = [
  { flag: '🇩🇪', name: 'Germany', co2: 36.2, renewable: 62.4, forest: 32.7, score: 84, trend: 'up' },
  { flag: '🇨🇳', name: 'China', co2: 141.8, renewable: 29.8, forest: 23.0, score: 52, trend: 'up' },
  { flag: '🇺🇸', name: 'United States', co2: 50.4, renewable: 21.4, forest: 33.9, score: 61, trend: 'up' },
  { flag: '🇧🇷', name: 'Brazil', co2: 12.9, renewable: 84.6, forest: 59.2, score: 76, trend: 'down' },
  { flag: '🇮🇳', name: 'India', co2: 29.8, renewable: 41.3, forest: 24.1, score: 58, trend: 'up' },
  { flag: '🇳🇴', name: 'Norway', co2: 2.3, renewable: 98.2, forest: 37.4, score: 96, trend: 'up' },
  { flag: '🇦🇺', name: 'Australia', co2: 14.7, renewable: 35.9, forest: 17.5, score: 63, trend: 'up' },
]

type SortKey = 'name' | 'co2' | 'renewable' | 'forest' | 'score'

const COLUMNS: { key: SortKey; label: string; numeric: boolean }[] = [
  { key: 'name', label: 'Country', numeric: false },
  { key: 'co2', label: 'CO₂ (Mt)', numeric: true },
  { key: 'renewable', label: 'Renewable %', numeric: true },
  { key: 'forest', label: 'Forest %', numeric: true },
  { key: 'score', label: 'Score', numeric: true },
]

function scoreColor(score: number) {
  if (score >= 85) return '#34d399'
  if (score >= 70) return '#22d3ee'
  if (score >= 55) return '#facc15'
  return '#fb923c'
}

export function CountryComparisonTable() {
  const [sortKey, setSortKey] = useState<SortKey>('score')
  const [asc, setAsc] = useState(false)

  const sorted = useMemo(() => {
    const copy = [...countries]
    copy.sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      if (typeof av === 'string' && typeof bv === 'string') {
        return asc ? av.localeCompare(bv) : bv.localeCompare(av)
      }
      return asc ? (av as number) - (bv as number) : (bv as number) - (av as number)
    })
    return copy
  }, [sortKey, asc])

  function toggleSort(key: SortKey) {
    if (key === sortKey) {
      setAsc((a) => !a)
    } else {
      setSortKey(key)
      setAsc(false)
    }
  }

  function downloadCsv() {
    const header = ['Country', 'CO2 (Mt)', 'Renewable %', 'Forest %', 'Score', 'Trend']
    const rows = sorted.map((c) => [c.name, c.co2, c.renewable, c.forest, c.score, c.trend])
    const csv = [header, ...rows].map((r) => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'country-climate-comparison.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="glass-panel rounded-3xl p-6">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-white">Country Climate Comparison</h3>
        <button
          onClick={downloadCsv}
          className="flex items-center gap-1.5 text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
        >
          <Download className="h-4 w-4" strokeWidth={2} />
          Download CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {COLUMNS.map((col) => {
                const isSorted = sortKey === col.key
                return (
                  <th
                    key={col.key}
                    className={`px-2 pb-3 text-xs font-medium uppercase tracking-wider text-white/40 ${
                      col.numeric ? 'text-right' : 'text-left'
                    }`}
                  >
                    <button
                      onClick={() => toggleSort(col.key)}
                      className={`inline-flex items-center gap-1 transition-colors hover:text-white/70 ${
                        col.numeric ? 'flex-row-reverse' : ''
                      } ${isSorted ? 'text-ice' : ''}`}
                    >
                      {col.label}
                      {isSorted &&
                        (asc ? (
                          <ChevronUp className="h-3 w-3" strokeWidth={2.5} />
                        ) : (
                          <ChevronDown className="h-3 w-3" strokeWidth={2.5} />
                        ))}
                    </button>
                  </th>
                )
              })}
              <th className="px-2 pb-3 text-right text-xs font-medium uppercase tracking-wider text-white/40">
                Trend
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((c) => (
              <tr
                key={c.name}
                className="transition-colors hover:bg-white/5"
                style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
              >
                <td className="rounded-l-xl px-2 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg leading-none">{c.flag}</span>
                    <span className="text-sm font-medium text-white">{c.name}</span>
                  </div>
                </td>
                <td className="px-2 py-3 text-right font-mono text-sm text-white/80">
                  {c.co2.toFixed(1)}
                </td>
                <td className="px-2 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <span className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-white/10 sm:block">
                      <span
                        className="block h-full rounded-full"
                        style={{ width: `${c.renewable}%`, background: '#22d3ee' }}
                      />
                    </span>
                    <span className="font-mono text-sm text-white/80">{c.renewable.toFixed(1)}</span>
                  </div>
                </td>
                <td className="px-2 py-3 text-right font-mono text-sm text-white/80">
                  {c.forest.toFixed(1)}
                </td>
                <td className="px-2 py-3 text-right">
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold"
                    style={{ background: `${scoreColor(c.score)}22`, color: scoreColor(c.score) }}
                  >
                    {c.score}
                  </span>
                </td>
                <td className="rounded-r-xl px-2 py-3 text-right">
                  {c.trend === 'up' ? (
                    <ArrowUp className="ml-auto h-4 w-4 text-green-400" strokeWidth={2.5} />
                  ) : (
                    <ArrowDown className="ml-auto h-4 w-4 text-red-400" strokeWidth={2.5} />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
