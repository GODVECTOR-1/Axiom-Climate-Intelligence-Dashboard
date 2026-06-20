import { create } from 'zustand'

export type MapLayer = 'all' | 'forest' | 'energy' | 'bio' | 'monitor'
export type NavSection =
  | 'Dashboard'
  | 'Ecosystem Map'
  | 'Carbon Analytics'
  | 'Renewables'
  | 'Water & Biodiversity'
  | 'Risk Assessment'

interface AxiomStore {
  // Navigation
  activeSection: NavSection
  setActiveSection: (section: NavSection) => void

  // Map
  activeLayer: MapLayer
  setActiveLayer: (layer: MapLayer) => void
  selectedRegion: string | null
  setSelectedRegion: (region: string | null) => void

  // UI
  notificationDrawerOpen: boolean
  setNotificationDrawerOpen: (open: boolean) => void
  searchModalOpen: boolean
  setSearchModalOpen: (open: boolean) => void

  // Data freshness
  lastUpdated: Date | null
  setLastUpdated: (date: Date) => void
}

export const useAxiomStore = create<AxiomStore>((set) => ({
  activeSection: 'Dashboard',
  setActiveSection: (section) => set({ activeSection: section }),

  activeLayer: 'all',
  setActiveLayer: (layer) => set({ activeLayer: layer }),
  selectedRegion: null,
  setSelectedRegion: (region) => set({ selectedRegion: region }),

  notificationDrawerOpen: false,
  setNotificationDrawerOpen: (open) => set({ notificationDrawerOpen: open }),
  searchModalOpen: false,
  setSearchModalOpen: (open) => set({ searchModalOpen: open }),

  lastUpdated: null,
  setLastUpdated: (date) => set({ lastUpdated: date }),
}))
