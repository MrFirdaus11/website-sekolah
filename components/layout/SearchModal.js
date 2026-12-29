'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Ikon from '@/components/ui/Ikon'
import { useSearchStore } from '@/store/useSearchStore'
import { cari } from '@/lib/cari'

const SARAN = ['PPDB', 'biaya', 'robotik', 'guru', 'ekstrakurikuler']

export default function SearchModal() {
  const isOpen = useSearchStore((s) => s.isOpen)
  const query = useSearchStore((s) => s.query)
  const setQuery = useSearchStore((s) => s.setQuery)
  const closeSearch = useSearchStore((s) => s.closeSearch)
  const openSearch = useSearchStore((s) => s.openSearch)
  const kotak = useRef(null)

  useEffect(() => {
    function tekan(e) {
      const mengetik = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')
      if ((e.key === '/' && !mengetik) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) {
        e.preventDefault()
        openSearch()
      }
    }
    document.addEventListener('keydown', tekan)
    return () => document.removeEventListener('keydown', tekan)
  }, [openSearch])

  useEffect(() => {
    const d = kotak.current
    if (!d) return
    if (isOpen && !d.open) d.showModal()
    if (!isOpen && d.open) d.close()
  }, [isOpen])

  const hasil = cari(query)

  return (
    <dialog ref={kotak} className="cari" aria-label="Cari di website" onClose={closeSearch} onClick={(e) => e.target === e.currentTarget && closeSearch()}>
      <div className="cari-isi">
        <div className="cari-kolom">
          <Ikon nama="cari" ukuran={22} />
          <input
            type="search"
            placeholder="Cari biaya, guru, atau berita"
            aria-label="Kata yang dicari"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <button type="button" onClick={closeSearch} aria-label="Tutup pencarian"><Ikon nama="tutup" ukuran={22} /></button>
        </div>
        {query.trim() ? (
          hasil.length ? (
            <ul className="cari-hasil">
              {hasil.map((h) => (
                <li key={h.jenis + h.judul}>
                  <Link href={h.href} onClick={closeSearch}><strong>{h.judul}</strong><span>{h.jenis}</span></Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="cari-kosong">Belum ada yang cocok dengan “{query}”. Coba kata yang lebih pendek.</p>
          )
        ) : (
          <div className="cari-saran">
            {SARAN.map((s) => <button key={s} type="button" onClick={() => setQuery(s)}>{s}</button>)}
          </div>
        )}
      </div>
    </dialog>
  )
}
