'use client'

import {
  LayoutDashboard,
  Globe2,
  BarChart2,
  Zap,
  Waves,
  ShieldAlert,
  type LucideIcon,
} from 'lucide-react'
import { useAxiomStore, type NavSection } from '@/lib/store'

const NAV: { icon: LucideIcon; label: NavSection }[] = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Globe2, label: 'Ecosystem Map' },
  { icon: BarChart2, label: 'Carbon Analytics' },
  { icon: Zap, label: 'Renewables' },
  { icon: Waves, label: 'Water & Biodiversity' },
  { icon: ShieldAlert, label: 'Risk Assessment' },
]

export function Sidebar() {
  const active = useAxiomStore((s) => s.activeSection)
  const setActive = useAxiomStore((s) => s.setActiveSection)

  return (
    <aside
      className="fixed bottom-0 left-0 top-0 z-50 hidden flex-col xl:flex"
      style={{ width: '88px' }}
    >
      <div
        className="m-3 flex h-[calc(100vh-24px)] flex-col items-center rounded-3xl py-4"
        style={{
          background: 'rgba(13,18,18,0.72)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.09)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}
      >
        {/* Logo */}
        <div
          className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ background: 'linear-gradient(135deg, #34a776, #22d3ee)', boxShadow: '0 0 20px rgba(52,167,118,0.3)' }}
        >
          <Globe2 className="h-5 w-5 text-white" />
        </div>

        {/* Nav */}
        <nav className="flex flex-1 flex-col items-center gap-2">
          {NAV.map((n) => {
            const Icon = n.icon
            const isActive = active === n.label
            return (
              <div key={n.label} className="group relative">
                <button
                  onClick={() => setActive(n.label)}
                  aria-label={n.label}
                  aria-current={isActive ? 'page' : undefined}
                  className="flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200"
                  style={
                    isActive
                      ? {
                          background: 'rgba(52,167,118,0.15)',
                          border: '1px solid rgba(52,167,118,0.25)',
                          color: '#34d399',
                        }
                      : {
                          border: '1px solid transparent',
                          color: 'rgba(255,255,255,0.4)',
                        }
                  }
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.8)'
                    if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.4)'
                    if (!isActive) e.currentTarget.style.background = 'transparent'
                  }}
                >
                  <Icon className="h-5 w-5" />
                </button>

                {/* Tooltip */}
                <span
                  className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  style={{
                    background: 'rgba(13,18,18,0.96)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                  }}
                >
                  {n.label}
                </span>
              </div>
            )
          })}
        </nav>

        {/* Status indicator */}
        <div className="mt-auto flex flex-col items-center gap-1 pt-2">
          <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-green-400" />
          <span className="text-[9px] uppercase tracking-widest text-green-400/60">LIVE</span>
        </div>
      </div>
    </aside>
  )
}
