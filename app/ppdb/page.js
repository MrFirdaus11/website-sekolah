import Link from 'next/link'
import PageHeader from '@/components/layout/PageHeader'
import Accordion from '@/components/ui/Accordion'
import SyaratDaftar from '@/components/ui/SyaratDaftar'
import Ikon from '@/components/ui/Ikon'
import { faq } from '@/lib/data'
import { SITE_CONFIG } from '@/lib/constants'
import { formatRupiah } from '@/lib/utils'

export const metadata = { title: `PPDB ${SITE_CONFIG.tahunAjar}` }

const biaya = [
  { item: 'SPP Bulanan', jumlah: 500000 },
  { item: 'Biaya Pembangunan (1x)', jumlah: 5000000 },
  { item: 'Seragam & Perlengkapan', jumlah: 1500000 },
  { item: 'Kegiatan Ekstrakurikuler', jumlah: 300000 },
  { item: 'Buku & Modul', jumlah: 750000 },
]

const alur = [
  { label: 'Daftar Online', desc: 'Isi form pendaftaran' },
  { label: 'Upload Dokumen', desc: 'Lengkapi persyaratan' },
  { label: 'Verifikasi', desc: 'Tim memverifikasi data' },
  { label: 'Pengumuman', desc: 'Hasil seleksi' },
]

export default function PPDBPage() {
  return (
    <>
      <PageHeader
        title={`PPDB ${SITE_CONFIG.tahunAjar}`}
        description="Penerimaan Peserta Didik Baru SMA Nusantara Mandiri"
        breadcrumb={[{ label: 'PPDB' }]}
        gambar={['/gambar/ortu.webp', '/gambar/siswa.webp']}
      />

      <section className="lapis">
        <div className="lebar">
          <h2 className="judul-bagian">Dari putih biru ke putih abu-abu</h2>
          <div className="alur">
            <img src="/gambar/smp.webp" alt="Dua siswa berseragam SMP" width="900" height="900" loading="lazy" />
            <ol>{alur.map((a) => <li key={a.label}><h3>{a.label}</h3><p>{a.desc}</p></li>)}</ol>
            <img src="/gambar/sma.webp" alt="Dua siswa yang sama, sekarang berseragam SMA" width="900" height="900" loading="lazy" />
          </div>
          <div className="alur-tombol">
            <Link href="/ppdb/daftar" className="tombol tombol--aksen tombol--lg">Daftar Sekarang</Link>
            <Link href="/ppdb/cek-status" className="tombol tombol--garis tombol--lg">Cek status pendaftaran</Link>
          </div>
        </div>
      </section>

      <section id="syarat" className="lapis lapis--toska">
        <div className="lebar syarat">
          <div>
            <h2 className="judul-bagian">Syarat pendaftaran</h2>
            <SyaratDaftar />
          </div>
          <div>
            <h2 className="judul-bagian">Rincian biaya pendidikan</h2>
            <table>
              <tbody>{biaya.map((b) => <tr key={b.item}><th scope="row">{b.item}</th><td>{formatRupiah(b.jumlah)}</td></tr>)}</tbody>
            </table>
            <a className="tombol tombol--kertas" href="/brosur-smanm.pdf" download><Ikon nama="unduh" ukuran={18} /> Download Brosur PPDB</a>
          </div>
        </div>
      </section>

      <section id="faq" className="lapis">
        <div className="lebar tanya-lebar">
          <div>
            <h2 className="judul-bagian">Pertanyaan umum</h2>
            <p className="pengantar">Temukan jawaban untuk pertanyaan yang sering diajukan.</p>
          </div>
          <Accordion items={faq} />
        </div>
      </section>
    </>
  )
}
