/**
 * Types mirroring the live Supabase schema for the AXIOM dashboard.
 * Note: `alerts.time_label` exists in the live table (e.g. "2 min ago") and is
 * used directly by the notification drawer.
 */

export type RegionType = 'forest' | 'energy' | 'bio' | 'monitor'
export type AlertLevel = 'CRITICAL' | 'HIGH' | 'ELEVATED' | 'MODERATE' | 'INFO'

export interface ClimateMetric {
  id: string
  recorded_at: string | null
  co2_emissions_gt: number
  carbon_offset_gt: number
  forest_coverage_pct: number
  renewable_energy_pct: number
  air_quality_index: number
  biodiversity_score: number
}

export interface Region {
  id: string
  name: string
  type: RegionType
  lat: number
  lng: number
  metric_label: string | null
  metric_value: string | null
  status: string | null
  created_at: string | null
}

export interface Alert {
  id: string
  region_id: string | null
  level: AlertLevel
  title: string
  description: string | null
  time_label: string | null
  is_read: boolean
  created_at: string | null
}

export interface CarbonHistory {
  id: string
  month: string
  year: number
  offset_gt: number
  emissions_gt: number
  recorded_at: string | null
}
