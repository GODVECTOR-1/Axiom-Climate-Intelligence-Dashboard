'use client'

import { useState } from 'react'
import { Globe2, Search, Bell, Layers3, ChevronDown } from 'lucide-react'
import {
  NotificationDrawer,
  FALLBACK_ALERTS,
} from '@/components/axiom/notification-drawer'
import { SearchModal } from '@/components/axiom/search-modal'
import { ProfileDropdown } from '@/components/axiom/profile-dropdown'
import { useAxiomStore, type NavSection } from '@/lib/store'
import { useAlerts } from '@/lib/hooks/useAlerts'

const NAV: { label: string; section: NavSection }[] = [
  { label: 'Atlas', section: 'Dashboard' },
  { label: 'Carbon', section: 'Carbon Analytics' },
  { label: 'Biodiversity', section: 'Water & Biodiversity' },
  { label: 'Energy', section: 'Renewables' },
  { label: 'Reports', section: 'Risk Assessment' },
]

export function TopBar() {
  const alerts = useAlerts()
  const alertList = alerts.data.length ? alerts.data : FALLBACK_ALERTS
  const unreadCount = alertList.filter((a) => !a.is_read).length
  const [profileOpen, setProfileOpen] = useState(false)

  const activeSection = useAxiomStore((s) => s.activeSection)
  const setActiveSection = useAxiomStore((s) => s.setActiveSection)
  const notificationDrawerOpen = useAxiomStore((s) => s.notificationDrawerOpen)
  const setNotificationDrawerOpen = useAxiomStore((s) => s.setNotificationDrawerOpen)
  const searchModalOpen = useAxiomStore((s) => s.searchModalOpen)
  const setSearchModalOpen = useAxiomStore((s) => s.setSearchModalOpen)

  return (
    <header className="relative z-20">
      <div className="glass-panel flex items-center gap-4 rounded-2xl px-4 py-3 md:px-5">
        {/* Brand */}
        <div className="flex items-center gap-3 pr-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ice/15 ring-1 ring-ice/40">
            <Globe2 className="h-5 w-5 text-ice" strokeWidth={2} />
          </div>
          <div className="leading-tight">
            <div className="font-display text-[17px] font-600 tracking-tight text-ivory">AXIOM</div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-ivory-faint">Climate OS</div>
          </div>
        </div>

        <div className="mx-1 hidden h-8 w-px bg-ice/15 lg:block" />

        {/* Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map(({ label, section }) => {
            const active = activeSection === section
            return (
              <button
                key={label}
                onClick={() => setActiveSection(section)}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                  active
                    ? 'bg-ice/12 text-ivory ring-1 ring-ice/25'
                    : 'text-ivory-dim hover:bg-white/5 hover:text-ivory'
                }`}
              >
                {label}
              </button>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {/* Search */}
          <button
            onClick={() => setSearchModalOpen(true)}
            className="hidden items-center gap-2 glass-pill px-3.5 py-2 transition-colors hover:bg-white/10 md:flex"
          >
            <Search className="h-4 w-4 text-ivory-faint" strokeWidth={2} />
            <span className="text-[12.5px] text-ivory-faint">Search 184 ecosystems</span>
          </button>

          {/* Mobile-only search icon */}
          <button
            onClick={() => setSearchModalOpen(true)}
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-ivory-dim ring-1 ring-ice/15 transition-colors hover:bg-white/10 hover:text-ivory md:hidden"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>

          <button
            aria-label="Map layers"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-ivory-dim ring-1 ring-ice/15 transition-colors hover:bg-white/10 hover:text-ivory"
          >
            <Layers3 className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
          <button
            onClick={() => setNotificationDrawerOpen(true)}
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-ivory-dim ring-1 ring-ice/15 transition-colors hover:bg-white/10 hover:text-ivory"
          >
            <Bell className="h-[18px] w-[18px]" strokeWidth={2} />
            {unreadCount > 0 && (
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-gold ring-2 ring-navy">
                <span className="sr-only">{unreadCount} unread alerts</span>
              </span>
            )}
          </button>

          {/* Avatar + dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen((o) => !o)}
              aria-label="Account menu"
              aria-expanded={profileOpen}
              className="flex items-center gap-2 rounded-xl bg-white/5 py-1.5 pl-1.5 pr-2.5 ring-1 ring-ice/15 transition-colors hover:bg-white/10"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold/90 text-[12px] font-700 text-navy">
                EV
              </span>
              <ChevronDown
                className={`h-4 w-4 text-ivory-faint transition-transform ${profileOpen ? 'rotate-180' : ''}`}
                strokeWidth={2}
              />
            </button>
            <ProfileDropdown open={profileOpen} onClose={() => setProfileOpen(false)} />
          </div>
        </div>
      </div>

      <NotificationDrawer
        open={notificationDrawerOpen}
        alerts={alertList}
        onClose={() => setNotificationDrawerOpen(false)}
        onMarkAllRead={alerts.markAllRead}
      />
      <SearchModal open={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
    </header>
  )
}
