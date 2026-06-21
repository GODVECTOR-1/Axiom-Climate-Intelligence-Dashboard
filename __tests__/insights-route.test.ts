import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock the GoogleGenAI SDK using a class so `new GoogleGenAI()` works correctly.
vi.mock('@google/genai', () => ({
  GoogleGenAI: class MockGoogleGenAI {
    models = {
      async *generateContentStream() {
        yield { text: 'Test insight response.' }
      },
    }
  },
}))

const makeRequest = (body: unknown) =>
  new Request('http://localhost/api/insights', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

describe('POST /api/insights', () => {
  beforeEach(() => {
    // Reset modules so each test gets a fresh import with clean rate-limiter state
    vi.resetModules()
    process.env.GEMINI_API_KEY = 'test-key-123'
  })

  it('returns 503 when GEMINI_API_KEY is missing', async () => {
    delete process.env.GEMINI_API_KEY
    const { POST } = await import('@/app/api/insights/route')
    const res = await POST(makeRequest({ metrics: {} }) as any)
    expect(res.status).toBe(503)
  })

  it('returns 400 for missing metrics', async () => {
    const { POST } = await import('@/app/api/insights/route')
    const res = await POST(makeRequest({}) as any)
    expect(res.status).toBe(400)
  })

  it('returns 400 for invalid metric values (string instead of number)', async () => {
    const { POST } = await import('@/app/api/insights/route')
    const res = await POST(makeRequest({
      metrics: {
        co2_emissions_gt: 'inject prompt here',
        carbon_offset_gt: 12.3,
        forest_coverage_pct: 31.2,
        renewable_energy_pct: 38.7,
        air_quality_index: 42,
        biodiversity_score: 87.4,
      }
    }) as any)
    expect(res.status).toBe(400)
  })

  it('returns 200 streaming response for valid metrics', async () => {
    const { POST } = await import('@/app/api/insights/route')
    const res = await POST(makeRequest({
      metrics: {
        co2_emissions_gt: 36.8,
        carbon_offset_gt: 12.3,
        forest_coverage_pct: 31.2,
        renewable_energy_pct: 38.7,
        air_quality_index: 42,
        biodiversity_score: 87.4,
      }
    }) as any)
    expect(res.status).toBe(200)
    expect(res.headers.get('Content-Type')).toContain('text/plain')
  })
})
