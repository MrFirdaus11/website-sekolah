'use client'

import Ikon from './Ikon'

export default function Pagination({ current, total, onChange }) {
  if (total <= 1) return null
  return (
    <nav className="halaman-ke" aria-label="Halaman berita">
      <button type="button" onClick={() => onChange(current - 1)} disabled={current <= 1} aria-label="Halaman sebelumnya"><Ikon nama="kiri" /></button>
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <button key={n} type="button" aria-current={n === current ? 'page' : undefined} onClick={() => onChange(n)}>{n}</button>
      ))}
      <button type="button" onClick={() => onChange(current + 1)} disabled={current >= total} aria-label="Halaman berikutnya"><Ikon nama="kanan" /></button>
    </nav>
  )
}
