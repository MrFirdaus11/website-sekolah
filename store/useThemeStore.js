'use client'

import { create } from 'zustand'
import { MALAM, jamSekarang } from '@/lib/jam'

function ingat(theme) {
  try { localStorage.setItem('theme', theme) } catch {}
}

function siang() {
  const j = jamSekarang()
  return j === MALAM ? 'robotik' : j
}

export const useThemeStore = create((set) => ({
  jam: null,
  theme: 'light',
  setJam: (jam) => set({ jam, theme: jam === MALAM ? 'dark' : 'light' }),
  setTheme: (theme) => set({ theme, jam: theme === 'dark' ? MALAM : siang() }),
  toggleTheme: () =>
    set((s) => {
      const theme = s.theme === 'light' ? 'dark' : 'light'
      ingat(theme)
      return { theme, jam: theme === 'dark' ? MALAM : siang() }
    }),
}))
