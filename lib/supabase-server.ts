import { createClient } from '@supabase/supabase-js'

/**
 * Server-side Supabase client for Route Handlers and Server Components.
 *
 * Uses SUPABASE_SERVICE_ROLE_KEY when available (elevated server-side access),
 * otherwise falls back to the public anon key for read-only access.
 * NEXT_PUBLIC_SUPABASE_URL is required — the app will fail fast at startup if
 * it is missing.
 */
const _supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL

if (!_supabaseUrl) {
  throw new Error(
    'Missing Supabase env vars. Copy .env.example to .env.local and fill in the values.'
  )
}

const supabaseUrl: string = _supabaseUrl

const _supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!_supabaseKey) {
  throw new Error(
    'Missing Supabase key env var. Set SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.'
  )
}

const supabaseKey: string = _supabaseKey

export function createServerSupabase() {
  return createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false },
  })
}
