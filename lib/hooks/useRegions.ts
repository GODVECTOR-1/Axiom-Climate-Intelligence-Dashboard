'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Region, RegionType } from '@/lib/types'

/** All regions, optionally filtered by type. */
export function useRegions(type?: RegionType | 'all') {
  const [data, setData] = useState<Region[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        let query = supabase.from('regions').select('*')
        if (type && type !== 'all') query = query.eq('type', type)
        const { data, error } = await query
        if (!active) return
        if (error) throw error
        setData((data ?? []) as Region[])
      } catch {
        if (active) setData([])
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [type])

  return { data, loading }
}
