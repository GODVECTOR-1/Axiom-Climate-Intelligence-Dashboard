'use client'

import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Alert } from '@/lib/types'

/**
 * Alerts ordered newest-first. `markRead` / `markAllRead` update optimistically;
 * the DB write only persists if an UPDATE RLS policy exists (read-only by
 * default), but the UI stays correct either way.
 */
export function useAlerts(limit = 10) {
  const [data, setData] = useState<Alert[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const { data, error } = await supabase
          .from('alerts')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(limit)
        if (!active) return
        if (error) throw error
        setData((data ?? []) as Alert[])
      } catch {
        if (active) {
          setData([])
          setError('Failed to load alerts')
        }
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [limit])

  const unreadCount = data.filter((a) => !a.is_read).length

  const markRead = useCallback(async (id: string) => {
    setData((prev) => prev.map((a) => (a.id === id ? { ...a, is_read: true } : a)))
    await supabase.from('alerts').update({ is_read: true }).eq('id', id)
  }, [])

  const markAllRead = useCallback(async () => {
    const ids = data.filter((a) => !a.is_read).map((a) => a.id)
    setData((prev) => prev.map((a) => ({ ...a, is_read: true })))
    if (ids.length) await supabase.from('alerts').update({ is_read: true }).in('id', ids)
  }, [data])

  return { data, unreadCount, loading, error, markRead, markAllRead }
}
