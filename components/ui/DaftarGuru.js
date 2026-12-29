'use client'

import { useState } from 'react'
import Ikon from './Ikon'
import { guru } from '@/lib/data'

const WARNA = ['toska', 'kunyit', 'genteng', 'daun']

export default function DaftarGuru() {
  const [kata, setKata] = useState('')
  const k = kata.trim().toLowerCase()
  const hasil = guru.filter((g) => `${g.nama} ${g.mapel} ${g.departemen}`.toLowerCase().includes(k))

  return (
    <>
      <label className="kolom-cari">
        <Ikon nama="cari" />
        <input type="search" placeholder="Cari nama atau mata pelajaran" aria-label="Cari guru" value={kata} onChange={(e) => setKata(e.target.value)} />
      </label>
      <ul className="orang">
        {hasil.map((g) => (
          <li key={g.id}>
            <div className={`orang-foto warna--${WARNA[g.id % 4]}`}><img src={g.foto} alt="" width="640" height="640" loading="lazy" /></div>
            <h3>{g.nama}</h3>
            <p><strong>{g.mapel}</strong> {g.gelar}</p>
          </li>
        ))}
      </ul>
      {!hasil.length && <p className="kosong">Tidak ada guru yang cocok dengan “{kata}”.</p>}
    </>
  )
}
