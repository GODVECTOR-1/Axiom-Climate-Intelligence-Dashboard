'use client'

import { LayoutDashboard, Map, Leaf, Zap, Bell, type LucideIcon } from 'lucide-react'
import { useAxiomStore, type NavSection } from '@/lib/store'

type Item =
  | { icon: LucideIcon; label: string; section: NavSection }
  | { icon: LucideIcon; label: string; action: 'alerts' }

const ITEMS: Item[] = [
  { icon: LayoutDashboard, label: 'Dashboard', section: 'Dashboard' },
  { icon: Map, label: 'Map', section: 'Ecosystem Map' },
  { icon: Leaf, label: 'Carbon', section: 'Carbon Analytics' },
  { icon: Zap, label: 'Energy', section: 'Renewables' },
  { icon: Bell, label: 'Alerts', action: 'alerts' },
]

export function MobileNavBar() {
  const activeSection = useAxiomStore((s) => s.activeSection)
  const setActiveSection = useAxiomStore((s) => s.setActiveSection)
  const setNotificationDrawerOpen = useAxiomStore((s) => s.setNotificationDrawerOpen)

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-50 flex h-16 items-center justify-around xl:hidden"
      style={{
        background: 'rgba(13,18,18,0.92)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderTop: '1px solid rgba(255,255,255,0.09)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {ITEMS.map((item) => {
        const Icon = item.icon
        const isActive = 'section' in item && activeSection === item.section
        return (
          <button
            key={item.label}
            onClick={() =>
              'section' in item
                ? setActiveSection(item.section)
                : setNotificationDrawerOpen(true)
            }
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            className="relative flex flex-1 flex-col items-center justify-center gap-0.5"
          >
            {isActive && (
              <span
                className="absolute top-1 h-1 w-1 rounded-full"
                style={{ background: '#34d399', boxShadow: '0 0 6px #34d399' }}
              />
            )}
            <Icon
              className="h-[22px] w-[22px] transition-colors"
              strokeWidth={2}
              style={{ color: isActive ? '#34d399' : 'rgba(255,255,255,0.35)' }}
            />
            {isActive && (
              <span className="text-[10px] font-medium" style={{ color: '#34d399' }}>
                {item.label}
              </span>
            )}
          </button>
        )
      })}
    </nav>
  )
}
