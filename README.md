# AXIOM — Climate Intelligence Dashboard

## Chosen Vertical

**Environmental & Climate Intelligence.**

AXIOM targets the climate-tech / sustainability vertical — specifically the operational monitoring and decision-support layer that governments, NGOs, and ESG-focused enterprises need to track planetary-scale environmental indicators. The dashboard consolidates satellite imagery, carbon accounting, biodiversity indices, renewable energy metrics, and climate risk assessments into a single real-time operating view.

The vertical was chosen because climate data today is fragmented across dozens of siloed sources (satellite feeds, sensor networks, governmental datasets). AXIOM demonstrates how a unified intelligence layer can surface actionable insights from that fragmentation — turning raw environmental telemetry into a decision-grade briefing.

---

## Approach and Logic

### Architecture Overview

The application follows a **three-tier** client–server architecture:

1. **Data layer — Supabase (PostgreSQL)**
   Four normalized tables (`climate_metrics`, `regions`, `alerts`, `carbon_history`) store time-series KPIs, geo-tagged monitoring stations, alert events, and monthly carbon offset/emission history. Row Level Security is enabled with public-read policies so the browser client can query directly using the publishable anon key, while a server-side service-role client is used for the AI insights API route.

2. **Application layer — Next.js 16 (App Router)**
   All UI is rendered as a single-page dashboard with client-side navigation via Zustand global state — no page-level routing. The six navigable sections (Dashboard, Ecosystem Map, Carbon Analytics, Renewables, Water & Biodiversity, Risk Assessment) are rendered conditionally in one `page.tsx`, sharing a common KPI row and sidebar. A Next.js API route (`/api/insights`) proxies calls to the Gemini API for AI-generated climate briefings, with Zod input validation and an in-memory rate limiter (5 req/min per IP).

3. **Presentation layer — Tailwind CSS 4 + custom design system**
   A bespoke "Climate Intelligence" theme built on a dark-navy palette with frosted-glass panels, ambient radial gradients, scan-line animations, and cinematic satellite photography backgrounds. Typography uses Inter (body) and Space Grotesk (display headings) loaded via `next/font/google`.

### Key Design Decisions

- **Zustand over React Context** for global state — the store manages active navigation section, map layer filters, selected region, notification drawer, and search modal state. Zustand was chosen for its minimal boilerplate and lack of provider nesting.
- **Leaflet.js for the interactive map** — renders monitoring stations as colored markers with category-based filtering (forest, energy, bio, monitor). Map tiles are proxied through a Next.js rewrite rule (`/tiles/:path*` → CARTO dark basemap) to comply with Content Security Policy.
- **Chart.js + react-chartjs-2** for all data visualizations — carbon trend lines, biodiversity health charts, and renewable energy mix doughnut charts.
- **Streaming AI responses** — the Gemini integration uses `generateContentStream` so the briefing text appears token-by-token in the UI, providing real-time feedback. Thinking budget is set to 0 to ensure all output tokens are visible content rather than chain-of-thought reasoning.
- **Security hardening** — Content Security Policy headers, X-Frame-Options DENY, rate limiting, and Zod schema validation on the AI endpoint.

---

## How the Solution Works

### Data Flow

```
Supabase (PostgreSQL)
    │
    ├── Browser client (anon key)
    │     ├── useClimateMetrics()   →  Latest KPI row → KPI cards, charts
    │     ├── useRegions()          →  Geo-tagged stations → Leaflet map markers
    │     ├── useAlerts()           →  Alert events → Notification drawer
    │     └── useCarbonHistory()    →  Monthly series → Carbon trend chart
    │
    └── Server client (service-role key)
          └── POST /api/insights
                ├── Validates metrics payload (Zod)
                ├── Rate-limits by IP (5/min)
                ├── Streams Gemini response → AI Climate Briefing panel
                └── Graceful fallback on quota/error
```

### Dashboard Sections

| Section | What it shows |
|---------|--------------|
| **Dashboard** | Full overview — satellite map, KPI cards, sustainability score, carbon offsets, net-zero timeline, signals, charts, risk panel, country comparison table, heatwave analytics, AI briefing, and field observatory imagery |
| **Ecosystem Map** | Full-width interactive Leaflet map with monitoring station markers + field observatory image strip |
| **Carbon Analytics** | Carbon accounting panel, offset tracking, trend chart, and AI insights side-by-side |
| **Renewables** | Map filtered to energy layer, renewable energy mix doughnut, carbon trend, imagery |
| **Water & Biodiversity** | Environmental signals panel, biodiversity health chart, detailed metric breakdowns |
| **Risk Assessment** | Climate risk scoring panel, country-by-country comparison table, heatwave analytics |

### AI Integration

When the `AxiomInsights` component mounts and climate metrics are available, it automatically POSTs the six core KPIs to `/api/insights`. The server validates the payload, constructs a prompt including the live numbers, and streams a Gemini 2.5 Flash response back. The user sees the briefing typewrite in real time and can hit "Regenerate" for a fresh analysis. If the API key is missing or quota is exhausted, the UI shows a graceful error message — the rest of the dashboard continues to function normally.

### UI / UX

- **Responsive layout** — icon sidebar on desktop (xl+), bottom navigation bar on mobile
- **Glassmorphism panels** — frosted-glass cards with `backdrop-filter: blur()`, subtle border illumination, and layered drop shadows
- **Cinematic background** — a full-viewport satellite photograph with a multi-stop gradient overlay and a subtle noise texture for depth
- **Micro-animations** — entry animations (`rise` keyframes), scan-line sweeps on the map, pinging live-status indicators, and drifting bird silhouettes as ambient atmosphere
- **Search and notifications** — global search modal and a slide-out notification drawer for climate alerts with severity badges

---

## Assumptions Made

1. **Supabase is pre-provisioned and seeded.** The `supabase/schema.sql` file documents the schema and seed data, but the live Supabase project is assumed to already exist with tables populated. The app will throw on startup if `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY` are not set.

2. **Gemini API key is optional.** The AI briefing feature degrades gracefully — if `GEMINI_API_KEY` is not set, the endpoint returns a 503 and the UI shows an informational message. All other dashboard functionality works without it.

3. **Climate data is illustrative, not live.** The seeded metrics (36.8 Gt CO₂ emissions, 31.2% forest coverage, etc.) are representative values based on real-world orders of magnitude but are not connected to a live data pipeline. In production, an ETL process would update the `climate_metrics` table from actual sources.

4. **Single-user, read-only access.** The dashboard is designed as a monitoring display. There is no user authentication or write-side functionality — all Supabase policies are public-read. This simplifies the architecture for a demonstration while reflecting the primary use case (analysts viewing data, not editing it).

5. **Map tiles are proxied.** CARTO dark basemap tiles are fetched through a Next.js rewrite (`/tiles/`) rather than loading directly from the CDN. This ensures map rendering complies with the strict Content Security Policy and avoids mixed-content issues.

6. **Modern browser required.** The UI relies on CSS features like `backdrop-filter`, CSS custom properties, and ES2020+ JavaScript. No polyfills are included for legacy browsers.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, React 19) |
| Styling | Tailwind CSS 4 + custom theme tokens |
| State | Zustand |
| Database | Supabase (PostgreSQL + RLS) |
| Maps | Leaflet.js + CARTO dark tiles |
| Charts | Chart.js + react-chartjs-2 |
| AI | Google Gemini 2.5 Flash (streaming) |
| Validation | Zod 4 |
| Package Manager | pnpm |
| Deployment | Vercel-ready |

---

## Getting Started

```bash
# Install dependencies
pnpm install

# Set environment variables (copy and fill in)
cp .env.example .env.local

# Required in .env.local:
#   NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
#   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
#   GEMINI_API_KEY=<your-gemini-api-key>  (optional)

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.
