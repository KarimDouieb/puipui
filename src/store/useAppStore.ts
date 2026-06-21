import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  collected: string[]
  unlockedId: string
  locality: string
  chantPlaying: string | null
  scanResult: string | null
  addToCollection: (id: string) => void
  setLocality: (loc: string) => void
  setChantPlaying: (id: string | null) => void
  setScanResult: (id: string | null) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      collected: ['mesange', 'rougegorge', 'merle', 'moineau', 'pinson'],
      unlockedId: 'chardonneret',
      locality: 'Bruxelles',
      chantPlaying: null,
      scanResult: null,
      addToCollection: (id) =>
        set((s) => ({ collected: [...new Set([...s.collected, id])] })),
      setLocality: (loc) => set({ locality: loc }),
      setChantPlaying: (id) => set({ chantPlaying: id }),
      setScanResult: (id) => set({ scanResult: id }),
    }),
    { name: 'pioupiou-store' }
  )
)
