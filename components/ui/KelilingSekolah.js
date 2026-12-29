'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

// x dan y adalah letak titik di gambar gedung, dalam persen.
const TITIK = [
  { id: 'ipa', label: 'Laboratorium IPA', desc: 'Lab fisika, kimia, biologi modern', x: 17.8, y: 46 },
  { id: 'komputer', label: 'Lab Komputer', desc: '60 unit PC dengan internet cepat', x: 82.2, y: 46 },
  { id: 'perpus', label: 'Perpustakaan Digital', desc: 'Koleksi buku fisik & e-book', x: 50, y: 37 },
  { id: 'lapangan', label: 'Lapangan Olahraga', desc: 'Basket, futsal, voli, bulutangkis', x: 50, y: 61 },
  { id: 'wifi', label: 'WiFi 24 Jam', desc: 'Akses internet di seluruh area', x: 31, y: 24 },
  { id: 'kelas', label: 'Ruang Kelas Smart', desc: 'LCD proyektor, AC, sound system', x: 67.5, y: 37 },
]

export default function KelilingSekolah() {
  const [pilih, setPilih] = useState(null)
  const t = TITIK.find((x) => x.id === pilih)

  return (
    <div className="keliling">
      <div className={cn('keliling-gambar', t && 'is-dekat')} style={t && { '--px': `${t.x}%`, '--py': `${t.y}%` }}>
        <div>
          <img src="/gambar/jam-istirahat-1200.webp" srcSet="/gambar/jam-istirahat-1200.webp 1200w, /gambar/jam-istirahat.webp 2200w" sizes="(max-width: 700px) 1200px, 2200px" width="2200" height="1364" alt="Maket 3D gedung sekolah dan halamannya" loading="lazy" />
          {TITIK.map((x, i) => (
            <button key={x.id} type="button" style={{ left: `${x.x}%`, top: `${x.y}%` }} aria-label={x.label} aria-pressed={pilih === x.id} onClick={() => setPilih(pilih === x.id ? null : x.id)}>
              {i + 1}
            </button>
          ))}
        </div>
      </div>
      <ol className="keliling-daftar">
        {TITIK.map((x) => (
          <li key={x.id}>
            <button type="button" aria-pressed={pilih === x.id} onClick={() => setPilih(pilih === x.id ? null : x.id)}>
              <strong>{x.label}</strong>
              <span>{x.desc}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
