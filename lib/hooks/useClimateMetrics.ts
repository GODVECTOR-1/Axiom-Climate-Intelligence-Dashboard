'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { ClimateMetric } from '@/lib/types'

/** Latest row from `climate_metrics`. `data` is null until loaded or on error. */
export function useClimateMetrics() {
  const [data, setData] = useState<ClimateMetric | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const { data, error } = await supabase
          .from('climate_metrics')
          .select('*')
          .order('recorded_at', { ascending: false })
          .limit(1)
          .maybeSingle()
        if (!active) return
        if (error) throw error
        setData((data as ClimateMetric | null) ?? null)
      } catch (e) {
        if (!active) return
        setError(e instanceof Error ? e.message : 'Failed to load metrics')
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  return { data, loading, error }
}
