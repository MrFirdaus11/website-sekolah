'use client'

import { useState, useEffect } from 'react'
import PageHeader from '@/components/layout/PageHeader'
import FilterBar from '@/components/ui/FilterBar'
import Pagination from '@/components/ui/Pagination'
import Ikon from '@/components/ui/Ikon'
import { KertasBerita } from '@/components/home/NewsSection'
import { beritaAwal } from '@/lib/data'

const PER_HALAMAN = 6

export default function BeritaPage() {
  const [data, setData] = useState(beritaAwal)
  const [kategori, setKategori] = useState('all')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetch('/api/berita')
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => json?.data?.length && setData(json.data))
      .catch(() => {})
  }, [])

  const categories = [...new Set(data.map((b) => b.kategori))]
  const kata = search.trim().toLowerCase()
  const hasil = data.filter((b) => (kategori === 'all' || b.kategori === kategori) && `${b.judul} ${b.excerpt}`.toLowerCase().includes(kata))
  const total = Math.ceil(hasil.length / PER_HALAMAN)
  const tampil = hasil.slice((page - 1) * PER_HALAMAN, page * PER_HALAMAN)

  return (
    <>
      <PageHeader title="Berita dan informasi" description="Ikuti perkembangan terbaru dari SMA Nusantara Mandiri" breadcrumb={[{ label: 'Berita' }]} gambar={['/gambar/alumni-5.webp']} />
      <section className="lapis">
        <div className="lebar">
          <div className="alat">
            <FilterBar categories={categories} active={kategori} onChange={(v) => { setKategori(v); setPage(1) }} label="Saring kategori berita" />
            <label className="kolom-cari">
              <Ikon nama="cari" />
              <input type="search" placeholder="Cari berita" aria-label="Cari berita" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} />
            </label>
          </div>
          <div className="kertas-kisi">{tampil.map((item) => <KertasBerita key={item.id} item={item} />)}</div>
          {!tampil.length && <p className="kosong">Tidak ada berita ditemukan. Coba kata atau kategori lain.</p>}
          <Pagination current={page} total={total} onChange={setPage} />
        </div>
      </section>
    </>
  )
}
