'use client'

import { useState, useEffect } from 'react'
import Ikon from '@/components/ui/Ikon'
import { cn } from '@/lib/utils'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={cn('ke-atas', visible && 'is-tampil')}
      tabIndex={visible ? 0 : -1}
      aria-label="Kembali ke atas"
    >
      <Ikon nama="atas" ukuran={22} />
    </button>
  )
}
