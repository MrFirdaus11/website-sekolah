'use client'

import { useState } from 'react'
import Link from 'next/link'
import { programStudi } from '@/lib/data'
import { cn } from '@/lib/utils'

export default function ProgramsGrid() {
  const [aktif, setAktif] = useState(programStudi[0].id)

  return (
    <section className="program">
      <div className="kepala-bagian">
        <h2>Pilih program yang cocok untukmu</h2>
        <p>Beragam program studi unggulan yang dirancang untuk mengembangkan bakat dan minat siswa.</p>
      </div>
      <div className="program-baris">
        {programStudi.map((p) => (
          <article
            key={p.id}
            className={cn('papan', `papan--${p.warna}`, aktif === p.id && 'is-buka')}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setAktif(p.id)}
          >
            <h3>
              <button type="button" aria-expanded={aktif === p.id} onClick={() => setAktif(p.id)}>{p.nama}</button>
            </h3>
            <div className="papan-isi" inert={aktif !== p.id}>
              <div>
                <p>{p.deskripsi}</p>
                <p className="papan-prospek"><strong>Bisa menjadi</strong> {p.prospek.join(', ')}</p>
                <Link href="/akademik#program-studi">Lihat programnya</Link>
              </div>
            </div>
            <img src={p.gambar} alt="" width="900" height="900" loading="lazy" />
          </article>
        ))}
      </div>
    </section>
  )
}
