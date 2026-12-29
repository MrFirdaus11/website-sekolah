import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/constants'
import { formatDate } from '@/lib/utils'

export default function CTABanner() {
  return (
    <section className="ajak">
      <div className="bintang" aria-hidden="true" />
      <div className="ajak-isi">
        <h2>Segera daftarkan putra/putri Anda</h2>
        <p>
          Bergabunglah bersama {SITE_CONFIG.name}. Dapatkan pendidikan berkualitas dengan fasilitas terbaik untuk masa
          depan generasi penerus bangsa.
        </p>
        <Link href="/ppdb" className="tombol tombol--aksen tombol--lg">Daftar Sekarang</Link>
        <p className="ajak-batas">Pendaftaran ditutup {formatDate(SITE_CONFIG.deadlinePendaftaran)}</p>
      </div>
      <img
        className="ajak-gedung"
        src="/gambar/jam-pentas-1200.webp"
        srcSet="/gambar/jam-pentas-1200.webp 1200w, /gambar/jam-pentas.webp 2200w"
        sizes="(max-width: 700px) 640px, 1180px"
        width="2200"
        height="1364"
        alt="Maket 3D sekolah pada malam pentas seni, lampu gantung menyala di halaman"
        loading="lazy"
      />
    </section>
  )
}
