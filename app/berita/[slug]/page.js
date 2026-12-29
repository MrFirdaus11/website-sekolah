'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import PageHeader from '@/components/layout/PageHeader'
import Ikon from '@/components/ui/Ikon'
import { KertasBerita } from '@/components/home/NewsSection'
import { beritaAwal } from '@/lib/data'
import { formatDate } from '@/lib/utils'
import { useToastStore } from '@/store/useToastStore'

export default function DetailBeritaPage() {
  const { slug } = useParams()
  const addToast = useToastStore((s) => s.addToast)
  const awal = beritaAwal.find((b) => b.slug === slug) || null
  const [dariApi, setDariApi] = useState(null)
  const [selesai, setSelesai] = useState(false)

  useEffect(() => {
    if (awal) return
    fetch(`/api/berita?slug=${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => json?.data?.slug && setDariApi(json.data))
      .catch(() => {})
      .finally(() => setSelesai(true))
  }, [slug, awal])

  const item = awal || dariApi

  if (!item) {
    return (
      <PageHeader title={selesai ? 'Berita tidak ditemukan' : 'Memuat berita…'} description={selesai ? 'Tautannya mungkin salah atau beritanya sudah dihapus.' : undefined} breadcrumb={[{ label: 'Berita', href: '/berita' }]} />
    )
  }

  const lain = beritaAwal.filter((b) => b.slug !== item.slug).slice(0, 2)

  async function salin() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      addToast('Tautan tersalin', 'success')
    } catch {
      addToast('Tautan tidak bisa disalin di browser ini', 'error')
    }
  }

  function wa() {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${item.judul} - ${window.location.href}`)}`, '_blank', 'noopener')
  }

  return (
    <>
      <PageHeader kecil title={item.judul} breadcrumb={[{ label: 'Berita', href: '/berita' }, { label: item.kategori }]} />
      <article className="lapis">
        <div className="bacaan">
          <p className="bacaan-info">{formatDate(item.createdAt)}, ditulis {item.author}</p>
          <img src={item.thumbnail} alt="" width="1024" height="640" />
          <div className="bacaan-isi" dangerouslySetInnerHTML={{ __html: item.konten }} />
          <div className="bacaan-alat no-print">
            <button type="button" className="tombol tombol--garis" onClick={salin}><Ikon nama="bagikan" ukuran={18} /> Salin Tautan</button>
            <button type="button" className="tombol tombol--garis" onClick={wa}><Ikon nama="obrolan" ukuran={18} /> Bagikan WhatsApp</button>
            <Link href="/berita" className="tombol tombol--polos">Semua Berita</Link>
          </div>
        </div>
        <div className="lebar bacaan-lain">
          <h2 className="judul-bagian">Berita terkait</h2>
          <div className="kertas-kisi">{lain.map((b) => <KertasBerita key={b.id} item={b} />)}</div>
        </div>
      </article>
    </>
  )
}
