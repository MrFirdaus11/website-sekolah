import Link from 'next/link'
import PageHeader from '@/components/layout/PageHeader'

export default function NotFound() {
  return (
    <>
      <PageHeader title="Halaman tidak ditemukan" description="Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan." breadcrumb={[{ label: '404' }]} gambar={['/gambar/siswa.webp']} />
      <section className="lapis"><div className="lebar"><Link href="/" className="tombol tombol--primary tombol--lg">Kembali ke Beranda</Link></div></section>
    </>
  )
}
