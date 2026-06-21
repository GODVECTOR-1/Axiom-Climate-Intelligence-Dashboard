import { describe, it, expect, vi } from 'vitest'

// Mock the Supabase-dependent hook so importing KpiCards doesn't
// trigger the Supabase client init (which throws without env vars).
vi.mock('@/lib/hooks/useClimateMetrics', () => ({
  useClimateMetrics: vi.fn(() => ({ data: null, loading: false, error: null })),
}))

import { liveValueFor } from '@/components/dashboard/KpiCards'
import type { ClimateMetric } from '@/lib/types'

const mockMetric: ClimateMetric = {
  id: 'test-1',
  recorded_at: '2024-01-01T00:00:00Z',
  co2_emissions_gt: 36.8,
  carbon_offset_gt: 12.3,
  forest_coverage_pct: 31.2,
  renewable_energy_pct: 38.7,
  air_quality_index: 42,
  biodiversity_score: 87.4,
}

describe('liveValueFor', () => {
  it('returns co2_emissions_gt for CO₂ Emissions', () => {
    expect(liveValueFor('CO₂ Emissions', mockMetric)).toBe('36.8')
  })

  it('returns carbon_offset_gt for Carbon Offset', () => {
    expect(liveValueFor('Carbon Offset', mockMetric)).toBe('12.3')
  })

  it('returns forest_coverage_pct for Forest Coverage', () => {
    expect(liveValueFor('Forest Coverage', mockMetric)).toBe('31.2')
  })

  it('returns renewable_energy_pct for Renewable Energy', () => {
    expect(liveValueFor('Renewable Energy', mockMetric)).toBe('38.7')
  })

  it('returns air_quality_index for Air Quality Index', () => {
    expect(liveValueFor('Air Quality Index', mockMetric)).toBe('42')
  })

  it('returns biodiversity_score for Biodiversity', () => {
    expect(liveValueFor('Biodiversity', mockMetric)).toBe('87.4')
  })

  it('returns undefined for unknown label', () => {
    expect(liveValueFor('Unknown', mockMetric)).toBeUndefined()
  })

  it('returns undefined when metric is null', () => {
    expect(liveValueFor('CO₂ Emissions', null)).toBeUndefined()
  })
})
