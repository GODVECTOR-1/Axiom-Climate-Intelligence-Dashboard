'use client'

import { X, TriangleAlert, ArrowUp, Info, CircleCheckBig } from 'lucide-react'
import type { Alert, AlertLevel } from '@/lib/types'

const TYPE_META: Record<AlertLevel, { color: string; Icon: typeof Info }> = {
  CRITICAL: { color: '#f87171', Icon: TriangleAlert },
  HIGH: { color: '#fb923c', Icon: ArrowUp },
  ELEVATED: { color: '#facc15', Icon: ArrowUp },
  MODERATE: { color: '#34d399', Icon: CircleCheckBig },
  INFO: { color: '#22d3ee', Icon: Info },
}

/** Used only if the live `alerts` query returns nothing (offline / RLS). */
export const FALLBACK_ALERTS: Alert[] = [
  {
    id: 'f1', region_id: null, level: 'CRITICAL',
    title: 'Southeast Asia Flood Risk',
    description: '92% probability index exceeded threshold',
    time_label: '2 min ago', is_read: false, created_at: null,
  },
  {
    id: 'f2', region_id: null, level: 'HIGH',
    title: 'Amazon Deforestation Alert',
    description: 'Satellite detected 1,240 hectares cleared',
    time_label: '18 min ago', is_read: false, created_at: null,
  },
  {
    id: 'f3', region_id: null, level: 'MODERATE',
    title: 'Coral Bleaching Warning',
    description: 'Great Barrier Reef thermal stress index elevated',
    time_label: '1 hr ago', is_read: false, created_at: null,
  },
  {
    id: 'f4', region_id: null, level: 'INFO',
    title: 'New Monitoring Station Online',
    description: 'Iceland Carbon Capture Station reporting nominal',
    time_label: '3 hr ago', is_read: true, created_at: null,
  },
]

interface NotificationDrawerProps {
  open: boolean
  alerts: Alert[]
  onClose: () => void
  onMarkAllRead: () => void
}

export function NotificationDrawer({
  open,
  alerts,
  onClose,
  onMarkAllRead,
}: NotificationDrawerProps) {
  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden={!open}
        onClick={onClose}
        className={`fixed inset-0 z-[60] transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        style={{ background: 'rgba(0,0,0,0.4)' }}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Alerts and notifications"
        aria-hidden={!open}
        className={`fixed right-0 top-0 z-[70] flex h-full w-80 flex-col transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          background: 'rgba(13,18,18,0.92)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderLeft: '1px solid rgba(255,255,255,0.09)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <h2 className="font-display text-base font-semibold text-ivory">
              Alerts &amp; Notifications
            </h2>
            <button
              onClick={onMarkAllRead}
              className="mt-0.5 text-xs font-medium text-cyan-400 transition-colors hover:text-cyan-300"
            >
              Mark all read
            </button>
          </div>
          <button
            onClick={onClose}
            aria-label="Close notifications"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-ivory-dim transition-colors hover:bg-white/10 hover:text-ivory"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2} />
          </button>
        </div>

        <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.08)' }} />

        {/* List */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {alerts.length === 0 ? (
            <p className="py-8 text-center text-sm text-white/40">No alerts right now</p>
          ) : (
            <div className="flex flex-col gap-3">
              {alerts.map((n) => {
                const { color, Icon } = TYPE_META[n.level] ?? TYPE_META.INFO
                return (
                  <article
                    key={n.id}
                    className="rounded-2xl p-3.5"
                    style={{
                      background: n.is_read ? 'rgba(13,18,18,0.5)' : 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderLeft: `3px solid ${color}`,
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg"
                        style={{ background: `${color}1f`, color }}
                      >
                        <Icon className="h-4 w-4" strokeWidth={2} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[10px] font-semibold uppercase tracking-wider"
                            style={{ color }}
                          >
                            {n.level}
                          </span>
                          {!n.is_read && (
                            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                          )}
                        </div>
                        <p className="mt-0.5 text-sm font-medium text-ivory">{n.title}</p>
                        {n.description && (
                          <p className="mt-0.5 text-xs leading-relaxed text-ivory-dim/70">
                            {n.description}
                          </p>
                        )}
                        {n.time_label && (
                          <p className="mt-1.5 text-[11px] text-white/35">{n.time_label}</p>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
