'use client'

import { ArrowUpRight } from 'lucide-react'

type Panel = {
  img: string
  alt: string
  tag: string
  title: string
  metric: string
  unit: string
}

const panels: Panel[] = [
  {
    img: '/amazon-canopy.webp',
    alt: 'Aerial view of dense rainforest canopy split by a winding river',
    tag: 'Sequestration',
    title: 'Amazon Basin',
    metric: '4.8',
    unit: 'Mt CO₂ / yr',
  },
  {
    img: '/wetlands.webp',
    alt: 'Migratory white birds flying low over golden-hour coastal wetlands',
    tag: 'Biodiversity',
    title: 'Tidal Wetlands',
    metric: '1,284',
    unit: 'species tracked',
  },
  {
    img: '/coastal-aerial.webp',
    alt: 'Turquoise tropical coastline with mangrove channels at golden hour',
    tag: 'Blue carbon',
    title: 'Mangrove Coast',
    metric: '1.2',
    unit: 'Mt stored',
  },
  {
    img: '/solar-farm.webp',
    alt: 'Vast desert solar farm photographed from above at dusk',
    tag: 'Renewables',
    title: 'Solar Array',
    metric: '67.5%',
    unit: 'grid share',
  },
]

export function ImageryStrip() {
  return (
    <section className="rise" style={{ animationDelay: '.28s' }}>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-ice">Field Observatory</div>
          <h2 className="mt-1.5 font-display text-2xl font-600 text-ivory text-balance md:text-[28px]">
            Living ecosystems, monitored from above
          </h2>
        </div>
        <button className="hidden items-center gap-1.5 glass-pill px-4 py-2 text-[13px] font-medium text-ivory transition-colors hover:text-ice md:flex">
          View archive
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {panels.map((p, i) => (
          <article
            key={p.title}
            className={`group relative overflow-hidden rounded-2xl ring-1 ring-white/10 ${
              i === 0 ? 'col-span-2 lg:col-span-1' : ''
            }`}
            style={{ aspectRatio: i === 0 ? '2 / 1' : '4 / 5' }}
          >
            <img
              src={p.img || '/placeholder.svg'}
              alt={p.alt}
              suppressHydrationWarning
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(180deg, rgba(9,26,36,0.1) 30%, rgba(9,26,36,0.92) 100%)' }}
            />
            <span className="absolute left-3 top-3 rounded-full bg-navy/65 px-2.5 py-1 text-[10.5px] font-600 uppercase tracking-[0.12em] text-ice ring-1 ring-ice/25 backdrop-blur">
              {p.tag}
            </span>
            <div className="absolute inset-x-3 bottom-3">
              <div className="font-display text-[16px] font-600 text-ivory">{p.title}</div>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="font-display text-[22px] font-700 leading-none text-gold">{p.metric}</span>
                <span className="text-[11px] text-ivory-dim">{p.unit}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
