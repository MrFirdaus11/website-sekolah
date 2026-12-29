import { berita, faq, galeriFoto, guru, programStudi } from './data'
import { NAV_ITEMS } from './constants'

const HALAMAN = [
  ...NAV_ITEMS.flatMap((n) => [{ judul: n.label, jenis: 'Halaman', href: n.href }, ...(n.children || []).map((c) => ({ judul: c.label, jenis: n.label, href: c.href }))]),
  { judul: 'Form Pendaftaran Online', jenis: 'PPDB', href: '/ppdb/daftar', kata: 'daftar siswa baru formulir' },
  { judul: 'Cek Status Pendaftaran', jenis: 'PPDB', href: '/ppdb/cek-status', kata: 'nomor registrasi hasil seleksi' },
  { judul: 'Syarat dan Biaya', jenis: 'PPDB', href: '/ppdb#syarat', kata: 'spp persyaratan uang sekolah' },
  { judul: 'Alumni', jenis: 'Halaman', href: '/alumni', kata: 'lulusan direktori' },
]

const SEMUA = [
  ...HALAMAN,
  ...berita.map((b) => ({ judul: b.judul, jenis: 'Berita', href: `/berita/${b.slug}`, kata: `${b.excerpt} ${b.kategori}` })),
  ...programStudi.map((p) => ({ judul: `Program ${p.nama}`, jenis: 'Program studi', href: '/akademik#program-studi', kata: `${p.deskripsi} ${p.prospek.join(' ')}` })),
  ...guru.map((g) => ({ judul: g.nama, jenis: `Guru, ${g.mapel}`, href: '/profil#guru', kata: g.departemen })),
  ...faq.map((f) => ({ judul: f.pertanyaan, jenis: 'Pertanyaan umum', href: '/ppdb#faq', kata: f.jawaban })),
  ...galeriFoto.map((g) => ({ judul: g.caption, jenis: 'Galeri', href: '/galeri', kata: g.album })),
]

export function cari(teks, batas = 7) {
  const kata = teks.toLowerCase().split(/\s+/).filter(Boolean)
  if (!kata.length) return []
  return SEMUA
    .map((s) => {
      const judul = s.judul.toLowerCase()
      const isi = `${judul} ${s.jenis} ${s.kata || ''}`.toLowerCase()
      if (!kata.every((k) => isi.includes(k))) return null
      return { ...s, nilai: kata.reduce((n, k) => n + (judul.startsWith(k) ? 3 : judul.includes(k) ? 2 : 0), 0) }
    })
    .filter(Boolean)
    .sort((a, b) => b.nilai - a.nilai)
    .slice(0, batas)
}
