'use client'

import { useEffect, useState } from 'react'
import PageHeader from '@/components/layout/PageHeader'
import FilterBar from '@/components/ui/FilterBar'
import Lightbox from '@/components/ui/Lightbox'
import Ikon from '@/components/ui/Ikon'
import { galeriFoto, galeriVideo } from '@/lib/data'
import { useToastStore } from '@/store/useToastStore'

export default function GaleriPage() {
  const addToast = useToastStore((s) => s.addToast)
  const [tab, setTab] = useState('foto')
  const [saring, setSaring] = useState('all')
  const [buka, setBuka] = useState(null)

  const [foto, setFoto] = useState(galeriFoto)
  const [video, setVideo] = useState(galeriVideo)

  useEffect(() => {
    const ambil = (type, pasang) =>
      fetch(`/api/galeri?type=${type}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((json) => json?.data?.length && pasang(json.data))
        .catch(() => {})
    ambil('foto', setFoto)
    ambil('video', setVideo)
  }, [])

  function putar(v) {
    if (v.embedId) window.open(`https://www.youtube.com/watch?v=${v.embedId}`, '_blank', 'noopener')
    else addToast('Videonya belum diunggah. Ini website contoh.', 'info')
  }

  const kunci = tab === 'foto' ? 'album' : 'kategori'
  const sumber = tab === 'foto' ? foto : video
  const kategori = [...new Set(sumber.map((s) => s[kunci]))]
  const hasil = sumber.filter((s) => saring === 'all' || s[kunci] === saring)

  return (
    <>
      <PageHeader title="Galeri kegiatan" description="Dokumentasi momen dan kegiatan SMA Nusantara Mandiri" breadcrumb={[{ label: 'Galeri' }]} gambar={['/gambar/alumni-2.webp']} />
      <section className="lapis">
        <div className="lebar">
          <div className="alat">
            <div className="pindah" role="group" aria-label="Jenis galeri">
              {[['foto', 'Foto'], ['video', 'Video']].map(([id, n]) => (
                <button key={id} type="button" aria-pressed={tab === id} onClick={() => { setTab(id); setSaring('all') }}>{n}</button>
              ))}
            </div>
            <FilterBar categories={kategori} active={saring} onChange={setSaring} label="Saring galeri" />
          </div>

          {tab === 'foto' ? (
            <div className="album">
              {hasil.map((f, i) => (
                <button key={f.id} type="button" onClick={() => setBuka(i)}>
                  <img src={f.src} alt="" loading="lazy" />
                  <span>{f.caption}<small>{f.album}, {f.tahun}</small></span>
                </button>
              ))}
            </div>
          ) : (
            <div className="video">
              {hasil.map((v) => (
                <button key={v.id} type="button" onClick={() => putar(v)}>
                  <span className="video-sampul"><img src={v.sampul || `https://img.youtube.com/vi/${v.embedId}/hqdefault.jpg`} alt="" loading="lazy" /><i><Ikon nama="putar" ukuran={26} /></i><b>{v.durasi}</b></span>
                  <strong>{v.judul}</strong>
                  <span>{v.kategori}</span>
                </button>
              ))}
            </div>
          )}
          {buka !== null && <Lightbox images={hasil} index={buka} onClose={() => setBuka(null)} />}
        </div>
      </section>
    </>
  )
}
