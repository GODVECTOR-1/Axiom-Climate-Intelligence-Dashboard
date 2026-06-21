'use client'

import 'leaflet/dist/leaflet.css'
import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useRegions } from '@/lib/hooks/useRegions'
import { useAxiomStore, type MapLayer } from '@/lib/store'
import type { Region, RegionType } from '@/lib/types'

const COLORS: Record<RegionType, string> = {
  forest: '#34a776',
  energy: '#22d3ee',
  bio: '#a3e635',
  monitor: '#f8fafc',
}

const TYPE_LABEL: Record<RegionType, string> = {
  forest: 'Forest',
  energy: 'Renewable',
  bio: 'Biodiversity',
  monitor: 'Monitor',
}

const LAYERS: { key: MapLayer; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'forest', label: 'Forest' },
  { key: 'energy', label: 'Energy' },
  { key: 'bio', label: 'Bio' },
  { key: 'monitor', label: 'Monitor' },
]

// Used only if the live `regions` query returns nothing.
const FALLBACK_REGIONS: Region[] = [
  ['Amazon Rainforest Conservation Zone', 'forest', -3.4653, -62.2159],
  ['Siberian Taiga Reforestation', 'forest', 61.524, 105.3188],
  ['North Sea Wind Farms', 'energy', 51.1657, 10.4515],
  ['Gobi Desert Solar Initiative', 'energy', 35.8617, 104.1954],
  ['California Solar Valley', 'energy', 36.7783, -119.4179],
  ['Nairobi Biodiversity Corridor', 'bio', -1.2921, 36.8219],
  ['Great Barrier Reef Monitoring', 'bio', -18.2871, 147.6992],
  ['Iceland Carbon Capture Station', 'monitor', 64.9631, -19.0208],
  ['Midwest Agricultural Sensors', 'monitor', 37.0902, -95.7129],
  ['Indian Solar Parks', 'energy', 20.5937, 78.9629],
  ['Australian Bushland Recovery', 'forest', -25.2744, 133.7751],
  ['UK Offshore Wind Network', 'energy', 55.3781, -3.436],
  ['European Air Quality Grid', 'monitor', 48.8566, 2.3522],
  ['Sydney Renewable Hub', 'energy', -33.8688, 151.2093],
  ['Nordic Forest Stewardship', 'forest', 60.472, 8.4689],
].map(([name, type, lat, lng], i) => ({
  id: `fallback-${i}`,
  name: name as string,
  type: type as RegionType,
  lat: lat as number,
  lng: lng as number,
  metric_label: null,
  metric_value: null,
  status: null,
  created_at: null,
}))

export function ClimateMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const instanceRef = useRef<any>(null)
  const markerLayerRef = useRef<any>(null)
  const LRef = useRef<any>(null)
  const [ready, setReady] = useState(false)

  const { data: liveRegions } = useRegions()
  const regions = liveRegions.length ? liveRegions : FALLBACK_REGIONS

  const activeLayer = useAxiomStore((s) => s.activeLayer)
  const setActiveLayer = useAxiomStore((s) => s.setActiveLayer)
  const selectedRegion = useAxiomStore((s) => s.selectedRegion)
  const setSelectedRegion = useAxiomStore((s) => s.setSelectedRegion)

  // ── Map init (once) ──────────────────────────────────────────────────────
  useEffect(() => {
    if (!mapRef.current || instanceRef.current) return

    import('leaflet').then((L) => {
      if (!mapRef.current || instanceRef.current) return

      const map = L.map(mapRef.current, {
        center: [20, 10],
        zoom: 2,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false,
        dragging: true,
        minZoom: 2,
        maxZoom: 10,
      })
      instanceRef.current = map

      // Tile layer via the /tiles proxy rewrite (see next.config.mjs).
      L.tileLayer('/tiles/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map)

      markerLayerRef.current = L.layerGroup().addTo(map)
      LRef.current = L

      // Inject pulse keyframes once.
      if (!document.getElementById('climate-map-styles')) {
        const style = document.createElement('style')
        style.id = 'climate-map-styles'
        style.textContent = `
          @keyframes pr {
            0%  { transform: scale(0.8); opacity: 0.5; }
            100%{ transform: scale(2.5); opacity: 0; }
          }
          .leaflet-container { background: #0a1014 !important; }
        `
        document.head.appendChild(style)
      }

      setReady(true)
    })

    return () => {
      instanceRef.current?.remove()
      instanceRef.current = null
      markerLayerRef.current = null
      LRef.current = null
    }
  }, [])

  // ── Render / re-render markers when regions or the active layer change ───
  useEffect(() => {
    const L = LRef.current
    const layer = markerLayerRef.current
    if (!ready || !L || !layer) return

    layer.clearLayers()

    const visible =
      activeLayer === 'all' ? regions : regions.filter((r) => r.type === activeLayer)

    visible.forEach((m) => {
      const color = COLORS[m.type] ?? '#f8fafc'
      const icon = L.divIcon({
        className: '',
        html: `
          <div style="position:relative;width:16px;height:16px;">
            <div style="width:16px;height:16px;border-radius:50%;background:${color};box-shadow:0 0 12px ${color}99;position:relative;z-index:2;"></div>
            <div style="position:absolute;inset:-8px;border-radius:50%;background:${color};opacity:0.35;animation:pr 2s cubic-bezier(.4,0,.6,1) infinite;"></div>
            <div style="position:absolute;inset:-16px;border-radius:50%;background:${color};opacity:0.18;animation:pr 2s cubic-bezier(.4,0,.6,1) infinite .5s;"></div>
          </div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      })

      L.marker([Number(m.lat), Number(m.lng)], { icon })
        .on('click', () => setSelectedRegion(m.name))
        .addTo(layer)
    })
  }, [ready, regions, activeLayer, setSelectedRegion])

  const handleZoom = (delta: number) => {
    instanceRef.current?.setZoom((instanceRef.current.getZoom() || 2) + delta)
  }

  const selected = selectedRegion
    ? regions.find((r) => r.name === selectedRegion) ?? null
    : null

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[20px]">
      {/* map */}
      <div ref={mapRef} className="h-full w-full rounded-[20px]" />

      {/* scan line */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[20px] opacity-25">
        <div
          className="absolute left-0 right-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, #22d3ee, transparent)',
            animation: 'scan 4s linear infinite',
          }}
        />
      </div>

      {/* top badges */}
      <div className="absolute left-5 top-5 z-20 flex items-center gap-3">
        <div
          className="flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-white/90"
          style={{ background: 'rgba(13,18,18,0.72)', border: '1px solid rgba(255,255,255,0.09)', backdropFilter: 'blur(16px)' }}
        >
          <span className="text-cyan-400">⊛</span> Satellite View
        </div>
        <div
          className="flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-white/90"
          style={{ background: 'rgba(13,18,18,0.72)', border: '1px solid rgba(255,255,255,0.09)', backdropFilter: 'blur(16px)' }}
        >
          <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-green-400" />
          {regions.length} Monitoring Points
        </div>
      </div>

      {/* zoom controls */}
      <div className="absolute right-5 top-5 z-20 flex flex-col gap-2">
        {['+', '−'].map((sym, i) => (
          <button
            key={sym}
            onClick={() => handleZoom(i === 0 ? 1 : -1)}
            aria-label={i === 0 ? 'Zoom in' : 'Zoom out'}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-white/70 transition-colors hover:bg-white/10"
            style={{ background: 'rgba(13,18,18,0.72)', border: '1px solid rgba(255,255,255,0.09)', backdropFilter: 'blur(16px)' }}
          >
            {sym}
          </button>
        ))}
      </div>

      {/* layer filter pills (below zoom controls) */}
      <div className="absolute right-5 top-[88px] z-20 flex flex-col items-end gap-1.5">
        {LAYERS.map((l) => {
          const active = activeLayer === l.key
          return (
            <button
              key={l.key}
              onClick={() => setActiveLayer(l.key)}
              className="rounded-lg px-3 py-1.5 text-[11px] font-medium transition-colors"
              style={
                active
                  ? { background: 'rgba(52,167,118,0.2)', border: '1px solid rgba(52,167,118,0.4)', color: '#34d399' }
                  : { background: 'rgba(13,18,18,0.72)', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.6)' }
              }
            >
              {l.label}
            </button>
          )
        })}
      </div>

      {/* legend */}
      <div className="absolute bottom-5 left-5 z-20 flex gap-4">
        {[
          { cls: '#34a776', label: 'Forest' },
          { cls: '#22d3ee', label: 'Renewable' },
          { cls: '#a3e635', label: 'Biodiversity' },
          { cls: '#f8fafc', label: 'Monitor' },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-2 text-xs text-white/70">
            <span className="h-3 w-3 rounded-full" style={{ background: l.cls, boxShadow: `0 0 8px ${l.cls}88` }} />
            {l.label}
          </div>
        ))}
      </div>

      {/* region detail panel */}
      {selected && <RegionDetailPanel region={selected} onClose={() => setSelectedRegion(null)} />}
    </div>
  )
}

function RegionDetailPanel({ region, onClose }: { region: Region; onClose: () => void }) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const color = COLORS[region.type] ?? '#f8fafc'

  return (
    <div
      className="absolute bottom-5 left-1/2 z-30 w-full max-w-sm px-4"
      style={{
        transform: `translate(-50%, ${shown ? '0' : '8px'})`,
        opacity: shown ? 1 : 0,
        transition: 'opacity .25s ease, transform .25s ease',
      }}
    >
      <div
        className="rounded-2xl p-5"
        style={{
          background: 'rgba(13,18,18,0.92)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.45)',
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span
              className="inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
              style={{ background: `${color}22`, color }}
            >
              {TYPE_LABEL[region.type] ?? region.type}
            </span>
            <h4 className="mt-2 font-display text-sm font-semibold leading-snug text-white">
              {region.name}
            </h4>
          </div>
          <button
            onClick={onClose}
            aria-label="Close region detail"
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        {(region.metric_label || region.metric_value) && (
          <div
            className="mt-4 flex items-center justify-between rounded-xl px-3 py-2.5"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <span className="text-xs uppercase tracking-wider text-white/40">
              {region.metric_label ?? 'Metric'}
            </span>
            <span className="text-sm font-semibold" style={{ color }}>
              {region.metric_value ?? '—'}
            </span>
          </div>
        )}

        <div className="mt-3 flex items-center gap-2 text-[11px] text-white/35">
          <span className="inline-flex h-1.5 w-1.5 rounded-full" style={{ background: color }} />
          {Number(region.lat).toFixed(2)}°, {Number(region.lng).toFixed(2)}°
        </div>
      </div>
    </div>
  )
}
