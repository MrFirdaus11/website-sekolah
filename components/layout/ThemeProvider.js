'use client'

import { useEffect } from 'react'
import { useThemeStore } from '@/store/useThemeStore'
import { MALAM } from '@/lib/jam'

export default function ThemeProvider({ children }) {
  const jam = useThemeStore((s) => s.jam)
  const setJam = useThemeStore((s) => s.setJam)

  useEffect(() => {
    setJam(document.documentElement.dataset.jam || 'robotik')
  }, [setJam])

  useEffect(() => {
    if (!jam) return
    const root = document.documentElement
    root.dataset.jam = jam
    root.classList.toggle('dark', jam === MALAM)
  }, [jam])

  return children
}
