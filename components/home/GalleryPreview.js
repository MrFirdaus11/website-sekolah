'use client'

import { useState } from 'react'
import Link from 'next/link'
import Lightbox from '@/components/ui/Lightbox'
import Ikon from '@/components/ui/Ikon'
import { galeriFoto } from '@/lib/data'

export default function GalleryPreview() {
  const [buka, setBuka] = useState(null)
  const foto = galeriFoto.slice(0, 6)

  return (
    <section className="momen">
      <div className="kepala-bagian">
        <h2>Momen terbaik kami</h2>
        <p>Dokumentasi berbagai kegiatan dan momen berharga di lingkungan sekolah.</p>
      </div>
      <div className="momen-kisi">
        {foto.map((f, i) => (
          <button key={f.id} type="button" onClick={() => setBuka(i)}>
            <img src={f.src} alt="" loading="lazy" width="800" height="800" />
            <span>{f.caption}</span>
          </button>
        ))}
      </div>
      <Link href="/galeri" className="tombol tombol--garis">Buka galeri <Ikon nama="panah" ukuran={18} /></Link>
      {buka !== null && <Lightbox images={foto} index={buka} onClose={() => setBuka(null)} />}
    </section>
  )
}
