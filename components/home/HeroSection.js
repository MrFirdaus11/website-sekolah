'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Langit from './Langit'
import Kabut from './Kabut'
import { useThemeStore } from '@/store/useThemeStore'
import { JADWAL } from '@/lib/jam'
import { SITE_CONFIG } from '@/lib/constants'
import { cn } from '@/lib/utils'

const TURUN = 260
const NAIK = 900
const DALAM = 0.3
const halus = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const cari = (id) => JADWAL.find((j) => j.id === id) || JADWAL[1]

export default function HeroSection() {
  const jam = useThemeStore((s) => s.jam)
  const setJam = useThemeStore((s) => s.setJam)
  const [tampil, setTampil] = useState(null)
  const [semua, setSemua] = useState(false)
  const bagian = useRef(null)
  const gedung = useRef(null)
  const foto = useRef({})
  const gerak = useRef({ id: 0, y: 1 })
  const kendali = useRef({ naik: 1, warna: JADWAL[1].warna })

  // Gedung turun ke kabut, gambarnya diganti saat tidak kelihatan, lalu naik lagi.
  useEffect(() => {
    if (!jam) return
    const g = gerak.current
    const baru = cari(jam)
    const dari = [...kendali.current.warna]
    const pasang = (y, naik, k) => {
      g.y = y
      kendali.current.naik = naik
      kendali.current.warna = dari.map((v, i) => v + (baru.warna[i] - v) * k)
      gedung.current?.style.setProperty('--turun', y.toFixed(4))
    }
    cancelAnimationFrame(g.id)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTampil(jam)
      pasang(0, 0, 1)
      return
    }
    const awal = g.y
    let mulai = 0
    let ganti = false
    let siap = 0
    const putar = (now) => {
      mulai ||= now
      const d = now - mulai
      if (!siap) {
        const x = Math.min(1, d / TURUN)
        pasang(awal + (DALAM - awal) * x * x * (3 - 2 * x), Math.max(kendali.current.naik, halus(0, TURUN, d)), halus(0, TURUN * 1.6, d))
        if (d >= TURUN && !ganti) {
          ganti = true
          setTampil(jam)
        }
        // tunggu gambarnya selesai dimuat, paling lama 4 detik
        const img = foto.current[jam]
        if (ganti && ((img?.complete && img.naturalWidth) || d > 4000)) siap = now
      } else {
        const r = now - siap
        const x = Math.min(1, r / NAIK)
        pasang((1 - x) ** 3.2 * DALAM, 1 - halus(60, NAIK, r), Math.max(halus(0, TURUN * 1.6, d), x))
        if (x === 1) return
      }
      g.id = requestAnimationFrame(putar)
    }
    g.id = requestAnimationFrame(putar)
    return () => cancelAnimationFrame(g.id)
  }, [jam])

  // Empat jam lainnya dimuat setelah halaman tenang.
  useEffect(() => {
    const t = setTimeout(() => setSemua(true), 2200)
    return () => clearTimeout(t)
  }, [])

  // Gulir dan gerakan mouse menggeser gedung sedikit.
  useEffect(() => {
    const el = bagian.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id = 0
    const perbarui = (sifat, nilai) => {
      cancelAnimationFrame(id)
      id = requestAnimationFrame(() => el.style.setProperty(sifat, nilai))
    }
    const gulir = () => scrollY < innerHeight * 1.2 && perbarui('--gulir', Math.round(scrollY))
    const mouse = (e) => perbarui('--x', (e.clientX / innerWidth - 0.5).toFixed(3))
    addEventListener('scroll', gulir, { passive: true })
    if (matchMedia('(pointer: fine)').matches) el.addEventListener('pointermove', mouse)
    return () => {
      removeEventListener('scroll', gulir)
      el.removeEventListener('pointermove', mouse)
      cancelAnimationFrame(id)
    }
  }, [])

  const kini = jam ? cari(jam) : null

  return (
    <section className="hero" ref={bagian}>
      <Langit />
      <div className="gedung" ref={gedung}>
        {JADWAL.map((j) => {
          const muat = semua || j.id === jam || j.id === tampil
          return muat ? (
            <img
              key={j.id}
              ref={(el) => { foto.current[j.id] = el }}
              className={cn(tampil === j.id && 'is-tampil')}
              src={`/gambar/jam-${j.id}-1200.webp`}
              srcSet={`/gambar/jam-${j.id}-1200.webp 1200w, /gambar/jam-${j.id}.webp 2200w`}
              sizes="(max-width: 700px) 720px, 1240px"
              width="2200"
              height="1364"
              alt={tampil === j.id ? `Maket 3D gedung ${SITE_CONFIG.name} pukul ${j.jam}: ${j.cerita.toLowerCase()}` : ''}
            />
          ) : null
        })}
      </div>
      <Kabut kendali={kendali} />

      <div className="hero-isi">
        <h1>Membangun Generasi <span>Unggul &amp; Berkarya</span></h1>
        <p>Selamat datang di {SITE_CONFIG.name}. Pendaftaran tahun ajaran {SITE_CONFIG.tahunAjar}.</p>
        <div className="hero-tombol">
          <Link href="/ppdb" className="tombol tombol--aksen tombol--lg">Daftar Sekarang</Link>
          <Link href="/profil" className="tombol tombol--kaca tombol--lg">Lihat Profil</Link>
        </div>
      </div>

      <div className="jadwal">
        <p aria-live="polite">{kini ? `${kini.jam} ${kini.cerita}` : '\u00a0'}</p>
        <div role="group" aria-label="Pilih jam sekolah">
          {JADWAL.map((j) => (
            <button key={j.id} type="button" aria-pressed={jam === j.id} onClick={() => setJam(j.id)}>
              <strong>{j.jam}</strong>
              <span>{j.nama}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
