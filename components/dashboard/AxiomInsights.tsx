'use client'

import { useEffect, useRef, useState } from 'react'
import { Sparkles, RefreshCw } from 'lucide-react'

interface Props {
  metrics: {
    co2_emissions_gt: number
    carbon_offset_gt: number
    forest_coverage_pct: number
    renewable_energy_pct: number
    air_quality_index: number
    biodiversity_score: number
  } | null
}

export function AxiomInsights({ metrics }: Props) {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const didAutoFetch = useRef(false)

  const fetchInsights = async () => {
    if (!metrics) return
    setLoading(true)
    setText('')
    setError(null)
    try {
      const res = await fetch('/api/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ metrics }),
      })
      if (!res.ok || !res.body) {
        const detail = await res.text().catch(() => '')
        throw new Error(detail || 'Failed to fetch insights')
      }
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        setText((prev) => prev + decoder.decode(value, { stream: true }))
      }
    } catch (e) {
      setError(
        e instanceof Error && e.message
          ? e.message
          : 'Intelligence briefing unavailable.',
      )
    } finally {
      setLoading(false)
    }
  }

  // Auto-generate once, when metrics first become available.
  useEffect(() => {
    if (metrics && !didAutoFetch.current) {
      didAutoFetch.current = true
      fetchInsights()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [metrics])

  return (
    <div className="glass-panel rounded-3xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ background: 'linear-gradient(135deg, #34a776, #22d3ee)' }}
          >
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-ice">
              AXIOM Intelligence
            </div>
            <h3 className="font-display text-sm font-semibold text-white">AI Climate Briefing</h3>
          </div>
        </div>
        <button
          onClick={fetchInsights}
          disabled={loading || !metrics}
          className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs text-white/60 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-40"
          style={{ border: '1px solid rgba(255,255,255,0.09)' }}
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Analyzing...' : 'Regenerate'}
        </button>
      </div>

      <div className="min-h-[80px]">
        {loading && !text && (
          <div className="space-y-2">
            {[100, 90, 75].map((w, i) => (
              <div
                key={i}
                className="h-3 animate-pulse rounded-full bg-white/10"
                style={{ width: `${w}%` }}
              />
            ))}
          </div>
        )}
        {error && !loading && !text && <p className="text-sm text-orange-400">{error}</p>}
        {text && (
          <p className="text-sm leading-relaxed text-white/80">
            {text}
            {loading && <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-ice" />}
          </p>
        )}
      </div>
    </div>
  )
}
