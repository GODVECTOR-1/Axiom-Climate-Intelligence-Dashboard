'use client'

import { useEffect, useRef } from 'react'
import { User, BarChart2, Bell, Globe, Shield, LogOut } from 'lucide-react'

interface ProfileDropdownProps {
  open: boolean
  onClose: () => void
}

const MENU = [
  { icon: User, label: 'Profile Settings' },
  { icon: BarChart2, label: 'My Reports' },
  { icon: Bell, label: 'Notification Preferences' },
  { icon: Globe, label: 'Region Access' },
] as const

export function ProfileDropdown({ open, onClose }: ProfileDropdownProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      ref={ref}
      role="menu"
      className="absolute right-0 top-full z-[70] mt-2 w-64 overflow-hidden rounded-2xl"
      style={{
        background: 'rgba(13,18,18,0.96)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.12)',
        boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 p-4">
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gold/90 text-sm font-bold text-navy">
          EV
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ivory">Eva Rodriguez</p>
          <p className="truncate text-xs text-ice">Climate Analyst</p>
          <p className="truncate text-[11px] text-white/40">eva@axiom.earth</p>
        </div>
      </div>

      <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.08)' }} />

      {/* Menu */}
      <div className="p-2">
        {MENU.map(({ icon: Icon, label }) => (
          <button
            key={label}
            role="menuitem"
            onClick={onClose}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
          >
            <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
            {label}
          </button>
        ))}
      </div>

      <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.08)' }} />

      <div className="p-2">
        <button
          role="menuitem"
          onClick={onClose}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
        >
          <Shield className="h-[18px] w-[18px]" strokeWidth={2} />
          Security
        </button>
        <button
          role="menuitem"
          onClick={onClose}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut className="h-[18px] w-[18px]" strokeWidth={2} />
          Sign Out
        </button>
      </div>
    </div>
  )
}
