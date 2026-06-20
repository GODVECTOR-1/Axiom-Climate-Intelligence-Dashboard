import { GoogleGenAI } from '@google/genai'
import { z } from 'zod'
import type { NextRequest } from 'next/server'

// Gemini SDK needs the Node runtime (not edge).
export const runtime = 'nodejs'

const SYSTEM_INSTRUCTION = `You are AXIOM, an AI climate intelligence analyst.
Analyze the provided real-time climate metrics and give a concise,
data-driven insight in 3-4 sentences. Be specific with the numbers.
Tone: authoritative, scientific, forward-looking.
End with one actionable recommendation.`

// ── Input validation schema ───────────────────────────────────────────────────
const MetricsSchema = z.object({
  co2_emissions_gt: z.number().min(0).max(1000),
  carbon_offset_gt: z.number().min(0).max(1000),
  forest_coverage_pct: z.number().min(0).max(100),
  renewable_energy_pct: z.number().min(0).max(100),
  air_quality_index: z.number().int().min(0).max(500),
  biodiversity_score: z.number().min(0).max(100),
})

// ── In-memory rate limiter ────────────────────────────────────────────────────
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX = 5
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return false
  }
  if (entry.count >= RATE_LIMIT_MAX) return true
  entry.count++
  return false
}

export async function POST(req: NextRequest) {
  // ── Rate limiting ───────────────────────────────────────────────────────────
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  if (isRateLimited(ip)) {
    return new Response('Too many requests. Please wait a minute.', { status: 429 })
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey || apiKey === 'your_gemini_key_here') {
    return new Response('AI insights unavailable: GEMINI_API_KEY is not configured.', {
      status: 503,
    })
  }

  // ── Input validation ────────────────────────────────────────────────────────
  let metrics: z.infer<typeof MetricsSchema>
  try {
    const body = await req.json()
    const parsed = MetricsSchema.safeParse(body?.metrics)
    if (!parsed.success) {
      return new Response('Invalid metrics payload.', { status: 400 })
    }
    metrics = parsed.data
  } catch {
    return new Response('Invalid request body.', { status: 400 })
  }

  const prompt = `Current global climate metrics:
- CO₂ Emissions: ${metrics.co2_emissions_gt} Gt
- Carbon Offset: ${metrics.carbon_offset_gt} Gt
- Forest Coverage: ${metrics.forest_coverage_pct}%
- Renewable Energy: ${metrics.renewable_energy_pct}%
- Air Quality Index: ${metrics.air_quality_index} (global avg)
- Biodiversity Score: ${metrics.biodiversity_score}/100

Provide your intelligence briefing.`

  try {
    const ai = new GoogleGenAI({ apiKey })
    const stream = await ai.models.generateContentStream({
      model: process.env.GEMINI_MODEL ?? 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        maxOutputTokens: 800,
        temperature: 0.7,
        // gemini-2.5-flash is a thinking model; without this it can spend the
        // whole token budget "thinking" and stream back no visible text.
        thinkingConfig: { thinkingBudget: 0 },
      },
    })

    const encoder = new TextEncoder()
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.text
            if (text) controller.enqueue(encoder.encode(text))
          }
        } catch {
          controller.enqueue(
            encoder.encode(' …briefing interrupted. Please regenerate in a moment.'),
          )
        } finally {
          controller.close()
        }
      },
    })

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'no-store',
      },
    })
  } catch (e) {
    const raw = e instanceof Error ? e.message : 'Unknown error'
    const isQuota = /429|RESOURCE_EXHAUSTED|quota/i.test(raw)
    if (isQuota) {
      return new Response(
        'AXIOM briefing paused — the Gemini free-tier quota was reached. Try again shortly, or set GEMINI_MODEL to a higher-quota model.',
        { status: 429 },
      )
    }
    return new Response('AI insights temporarily unavailable. Please try again.', {
      status: 502,
    })
  }
}
