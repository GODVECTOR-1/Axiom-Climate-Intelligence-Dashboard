'use client'

import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { Search, X } from 'lucide-react'

interface SearchItem {
  type: string
  label: string
  metric: string
  color: string
}

const SEARCH_DATA: SearchItem[] = [
  { type: 'forest', label: 'Amazon Rainforest Conservation Zone', metric: '4.8 Mt CO₂/yr', color: '#34a776' },
  { type: 'forest', label: 'Siberian Taiga Reforestation', metric: '+2.1M ha', color: '#34a776' },
  { type: 'energy', label: 'North Sea Wind Farms', metric: '67.5% grid', color: '#22d3ee' },
  { type: 'energy', label: 'Gobi Desert Solar Initiative', metric: '8,420 TWh', color: '#22d3ee' },
  { type: 'energy', label: 'California Solar Valley', metric: '38.7% share', color: '#22d3ee' },
  { type: 'bio', label: 'Nairobi Biodiversity Corridor', metric: '1,284 species', color: '#a3e635' },
  { type: 'bio', label: 'Great Barrier Reef Monitoring', metric: 'Index 87.4', color: '#a3e635' },
  { type: 'monitor', label: 'Iceland Carbon Capture Station', metric: '−6.1 Mt net', color: '#f8fafc' },
  { type: 'monitor', label: 'Midwest Agricultural Sensors', metric: '4,291 points', color: '#f8fafc' },
  { type: 'energy', label: 'Indian Solar Parks', metric: '+4.2% YoY', color: '#22d3ee' },
]

const RECENT = ['Amazon Basin', 'Carbon Offset', 'Nordic Forests', 'Solar Initiatives']

export function useSearchModal() {
  const [open, setOpen] = useState(false)
  const openModal = useCallback(() => setOpen(true), [])
  const closeModal = useCallback(() => setOpen(false), [])
  return { open, openModal, closeModal }
}

interface SearchModalProps {
  open: boolean
  onClose: () => void
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return SEARCH_DATA.filter((d) => d.label.toLowerCase().includes(q))
  }, [query])

  // Focus on open, reset on close
  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      const t = setTimeout(() => inputRef.current?.focus(), 60)
      return () => clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  // Keyboard handling
  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowDown' && results.length) {
        e.preventDefault()
        setActiveIndex((i) => (i + 1) % results.length)
      } else if (e.key === 'ArrowUp' && results.length) {
        e.preventDefault()
        setActiveIndex((i) => (i - 1 + results.length) % results.length)
      } else if (e.key === 'Enter' && results.length) {
        e.preventDefault()
        // eslint-disable-next-line no-console
        console.log('[v0] Selected ecosystem:', results[activeIndex]?.label)
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, results, activeIndex, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]"
      style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="Search ecosystems"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-3xl"
        style={{
          background: 'rgba(13,18,18,0.96)',
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
          border: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        {/* Input row */}
        <div className="flex items-center gap-3 px-5 py-4">
          <Search className="h-5 w-5 flex-shrink-0 text-ivory-faint" strokeWidth={2} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 184 ecosystems"
            className="flex-1 border-0 bg-transparent text-lg text-white outline-none placeholder:text-white/30"
          />
          <button
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-ivory-dim transition-colors hover:bg-white/10 hover:text-ivory"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.08)' }} />

        {/* Body */}
        <div className="max-h-[50vh] overflow-y-auto p-4">
          {query.trim() === '' ? (
            <div>
              <p className="mb-2 px-1 text-[11px] font-medium uppercase tracking-wider text-white/40">
                Recent searches
              </p>
              <div className="flex flex-wrap gap-2">
                {RECENT.map((r) => (
                  <button
                    key={r}
                    onClick={() => setQuery(r)}
                    className="rounded-full px-3 py-1.5 text-[13px] text-ivory-dim transition-colors hover:bg-white/10 hover:text-ivory"
                    style={{
                      background: 'rgba(9,26,36,0.6)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <p className="py-8 text-center text-sm text-white/40">
              No ecosystems match &ldquo;{query}&rdquo;
            </p>
          ) : (
            <ul className="flex flex-col gap-1">
              {results.map((r, i) => (
                <li key={r.label}>
                  <button
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => {
                      // eslint-disable-next-line no-console
                      console.log('[v0] Selected ecosystem:', r.label)
                      onClose()
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors"
                    style={{
                      background: i === activeIndex ? 'rgba(255,255,255,0.06)' : 'transparent',
                    }}
                  >
                    <span
                      className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                      style={{ background: r.color, boxShadow: `0 0 6px ${r.color}88` }}
                    />
                    <span className="flex-1 truncate text-sm text-ivory">{r.label}</span>
                    <span className="rounded-md px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/50 ring-1 ring-white/10">
                      {r.type}
                    </span>
                    <span className="flex-shrink-0 text-xs font-medium text-ice">{r.metric}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
