'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { CarbonHistory } from '@/lib/types'

const MONTH_ORDER = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

/** All carbon history rows, sorted by year then calendar month. */
export function useCarbonHistory() {
  const [data, setData] = useState<CarbonHistory[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const { data, error } = await supabase
          .from('carbon_history')
          .select('*')
          .order('year', { ascending: true })
        if (!active) return
        if (error) throw error
        const sorted = ((data ?? []) as CarbonHistory[]).slice().sort(
          (a, b) =>
            a.year - b.year ||
            MONTH_ORDER.indexOf(a.month) - MONTH_ORDER.indexOf(b.month),
        )
        setData(sorted)
      } catch {
        if (active) setData([])
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  return { data, loading }
}
