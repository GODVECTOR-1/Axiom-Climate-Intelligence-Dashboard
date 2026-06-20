'use client'

import { useEffect } from 'react'
import { TopBar } from '@/components/axiom/top-bar'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { KpiCards } from '@/components/dashboard/KpiCards'
import { ClimateMap } from '@/components/dashboard/ClimateMap'
import { SignalsPanel } from '@/components/axiom/signals-panel'
import { CarbonPanel } from '@/components/axiom/carbon-panel'
import { ImageryStrip } from '@/components/axiom/imagery-strip'
import { MobileNavBar } from '@/components/axiom/mobile-nav-bar'
import { CountryComparisonTable } from '@/components/dashboard/CountryComparisonTable'
import { HeatwaveAnalytics } from '@/components/dashboard/HeatwaveAnalytics'
import {
  SustainabilityScore,
  CarbonOffsetPanel,
  NetZeroTimeline,
} from '@/components/dashboard/SustainabilityPanels'
import {
  BottomCharts,
  DetailSection,
  ClimateRiskPanel,
} from '@/components/dashboard/BottomPanels'
import {
  CarbonTrendChart,
  BiodiversityChart,
  RenewableChart,
} from '@/components/dashboard/Charts'
import { AxiomInsights } from '@/components/dashboard/AxiomInsights'
import { useClimateMetrics } from '@/lib/hooks/useClimateMetrics'
import { useAxiomStore } from '@/lib/store'

// ── Reusable building blocks ──────────────────────────────────────────────────
function MapPanel() {
  return (
    <div
      className="glass-panel flex h-full flex-col overflow-hidden rounded-3xl"
      style={{ minHeight: '560px' }}
    >
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-ice">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ice opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ice" />
            </span>
            Satellite Intelligence — Live
          </div>
          <h2 className="mt-1.5 font-display text-xl font-600 text-ivory text-balance">
            Global Environmental Monitoring Network
          </h2>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          {[
            { color: '#34a776', label: 'Forest' },
            { color: '#22d3ee', label: 'Renewable' },
            { color: '#a3e635', label: 'Biodiversity' },
            { color: '#f8fafc', label: 'Monitor' },
          ].map((l) => (
            <span
              key={l.label}
              className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium text-ivory-dim ring-1 ring-ice/15"
              style={{ background: 'rgba(9,26,36,0.6)', backdropFilter: 'blur(8px)' }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: l.color, boxShadow: `0 0 6px ${l.color}88` }}
              />
              {l.label}
            </span>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-hidden rounded-b-3xl" style={{ minHeight: '460px' }}>
        <ClimateMap />
      </div>
    </div>
  )
}

function RightColumn() {
  return (
    <div className="flex flex-col gap-5">
      <SustainabilityScore />
      <CarbonOffsetPanel />
      <NetZeroTimeline />
    </div>
  )
}

function ChartCard({
  title,
  badge,
  children,
}: {
  title: string
  badge?: string
  children: React.ReactNode
}) {
  return (
    <div className="glass-panel rounded-3xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display font-semibold text-white">{title}</h3>
        {badge && <span className="text-xs font-medium text-cyan-400">{badge}</span>}
      </div>
      <div className="relative h-48">{children}</div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Page() {
  const activeSection = useAxiomStore((s) => s.activeSection)
  const setActiveLayer = useAxiomStore((s) => s.setActiveLayer)
  const { data: climateData } = useClimateMetrics()

  // Keep the shared map layer in sync with the active section.
  useEffect(() => {
    if (activeSection === 'Renewables') setActiveLayer('energy')
    else if (activeSection === 'Dashboard' || activeSection === 'Ecosystem Map')
      setActiveLayer('all')
  }, [activeSection, setActiveLayer])

  function renderSection() {
    switch (activeSection) {
      case 'Ecosystem Map':
        return (
          <>
            <div className="mt-5">
              <MapPanel />
            </div>
            <div className="mt-5">
              <ImageryStrip />
            </div>
          </>
        )

      case 'Carbon Analytics':
        return (
          <>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <CarbonPanel />
              <CarbonOffsetPanel />
            </div>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <ChartCard title="Carbon Reduction Trends">
                <CarbonTrendChart />
              </ChartCard>
              <AxiomInsights metrics={climateData} />
            </div>
          </>
        )

      case 'Renewables':
        return (
          <>
            <div className="mt-5">
              <MapPanel />
            </div>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <ChartCard title="Renewable Energy Mix" badge="8,420 TWh">
                <RenewableChart />
              </ChartCard>
              <ChartCard title="Carbon Reduction Trends">
                <CarbonTrendChart />
              </ChartCard>
            </div>
            <div className="mt-5">
              <ImageryStrip />
            </div>
          </>
        )

      case 'Water & Biodiversity':
        return (
          <>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <SignalsPanel />
              <ChartCard title="Biodiversity Health" badge="Index 87.4">
                <BiodiversityChart />
              </ChartCard>
            </div>
            <div className="mt-5">
              <DetailSection />
            </div>
          </>
        )

      case 'Risk Assessment':
        return (
          <>
            <div className="mt-5">
              <ClimateRiskPanel />
            </div>
            <div className="mt-5">
              <CountryComparisonTable />
            </div>
            <div className="mt-5">
              <HeatwaveAnalytics />
            </div>
          </>
        )

      // Dashboard — the full layout
      default:
        return (
          <>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
              <div className="md:col-span-8">
                <MapPanel />
              </div>
              <div className="md:col-span-4">
                <RightColumn />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <SignalsPanel />
              <CarbonPanel />
            </div>

            <div className="mt-5">
              <BottomCharts />
            </div>

            <div className="mt-5">
              <DetailSection />
            </div>

            <div className="mt-5">
              <ClimateRiskPanel />
            </div>

            <div className="mt-5">
              <AxiomInsights metrics={climateData} />
            </div>

            <div className="mt-5">
              <CountryComparisonTable />
            </div>

            <div className="mt-5">
              <HeatwaveAnalytics />
            </div>

            <div className="mt-5">
              <ImageryStrip />
            </div>
          </>
        )
    }
  }

  return (
    <>
      {/* Cinematic photographic background */}
      <div className="bg-cinematic" aria-hidden="true" />

      {/* Noise texture overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.025]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Icon sidebar (desktop) */}
      <Sidebar />

      {/* Full-width layout, offset for sidebar on xl+ */}
      <div className="relative z-10 flex min-h-screen flex-col xl:ml-[88px]">
        {/* Top navigation bar */}
        <div className="sticky top-0 z-30 px-4 pt-4 xl:px-6">
          <TopBar />
        </div>

        {/* Main scrollable content */}
        <main className="flex-1 px-4 pb-20 pt-5 xl:px-6 xl:pb-8">
          {/* KPI row is shown on every section */}
          <KpiCards />

          {/* Section content */}
          <div key={activeSection} className="transition-opacity duration-300">
            {renderSection()}
          </div>
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <MobileNavBar />
    </>
  )
}
