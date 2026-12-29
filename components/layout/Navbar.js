'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Ikon from '@/components/ui/Ikon'
import { useThemeStore } from '@/store/useThemeStore'
import { useSearchStore } from '@/store/useSearchStore'
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [turun, setTurun] = useState(false)
  const [menu, setMenu] = useState(false)
  const pathname = usePathname()
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)
  const openSearch = useSearchStore((s) => s.openSearch)

  useEffect(() => {
    const onScroll = () => setTurun(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    if (!menu) return
    const tekan = (e) => e.key === 'Escape' && setMenu(false)
    document.addEventListener('keydown', tekan)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', tekan)
    }
  }, [menu])

  const di = (href) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/'))
  const malam = theme === 'dark'

  return (
    <header className={cn('kepala', turun && 'is-turun', menu && 'is-menu')}>
      <div className="kepala-isi">
        <Link href="/" className="merek" onClick={() => setMenu(false)}>
          <img src="/gambar/logo.webp" alt="" width="44" height="44" />
          <span>{SITE_CONFIG.name}</span>
        </Link>

        <nav className="menu" aria-label="Menu utama">
          {NAV_ITEMS.map((item) => (
            <div key={item.href} className="menu-butir">
              <Link href={item.href} aria-current={di(item.href) ? 'page' : undefined}>{item.label}</Link>
              {item.children && (
                <div className="menu-anak">
                  <div>
                    {item.children.map((c) => <Link key={c.href} href={c.href}>{c.label}</Link>)}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="kepala-alat">
          <button type="button" onClick={openSearch} aria-label="Cari di website"><Ikon nama="cari" /></button>
          <button type="button" onClick={toggleTheme} aria-label={malam ? 'Ganti ke siang' : 'Ganti ke malam'}>
            <Ikon nama={malam ? 'matahari' : 'bulan'} />
          </button>
          <button type="button" className="tombol-menu" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="menu-hp" aria-label={menu ? 'Tutup menu' : 'Buka menu'}>
            <Ikon nama={menu ? 'tutup' : 'menu'} ukuran={24} />
          </button>
        </div>
      </div>

      <div className="menu-hp" id="menu-hp" inert={!menu}>
        <nav aria-label="Menu">
          {NAV_ITEMS.map((item) => (
            <div key={item.href}>
              <Link href={item.href} aria-current={di(item.href) ? 'page' : undefined} onClick={() => setMenu(false)}>{item.label}</Link>
              {item.children && (
                <p>
                  {item.children.map((c) => <Link key={c.href} href={c.href} onClick={() => setMenu(false)}>{c.label}</Link>)}
                </p>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  )
}
