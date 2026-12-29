import PageHeader from '@/components/layout/PageHeader'
import Timeline from '@/components/ui/Timeline'
import KelilingSekolah from '@/components/ui/KelilingSekolah'
import DaftarGuru from '@/components/ui/DaftarGuru'
import { guru } from '@/lib/data'

export const metadata = { title: 'Profil' }

const prestasi = [
  { tahun: '2026', bidang: 'Akademik', prestasi: 'Medali Emas OSN Fisika' },
  { tahun: '2026', bidang: 'Non-Akademik', prestasi: 'Juara 1 Basket Tingkat Kota' },
  { tahun: '2025', bidang: 'Akademik', prestasi: 'Juara 2 Debat Bahasa Inggris' },
  { tahun: '2025', bidang: 'Non-Akademik', prestasi: 'Juara 3 Paduan Suara Nasional' },
  { tahun: '2024', bidang: 'Akademik', prestasi: 'Medali Perak Olimpiade Matematika' },
  { tahun: '2024', bidang: 'Non-Akademik', prestasi: 'Juara 1 Robotik Regional' },
]

const misi = [
  'Menyelenggarakan pendidikan berkualitas yang berorientasi pada pengembangan potensi akademik dan non-akademik.',
  'Menanamkan nilai-nilai keimanan, ketakwaan, dan akhlak mulia dalam setiap aspek pembelajaran.',
  'Mengembangkan kurikulum yang adaptif terhadap perkembangan teknologi dan kebutuhan global.',
  'Membangun kemitraan strategis dengan berbagai institusi untuk memperluas wawasan siswa.',
  'Menciptakan lingkungan sekolah yang aman, nyaman, dan kondusif untuk belajar.',
]

const pimpinan = guru.find((g) => g.departemen === 'Pimpinan')
const departemen = [...new Set(guru.map((g) => g.departemen))].filter((d) => d !== 'Pimpinan')

export default function ProfilPage() {
  return (
    <>
      <PageHeader
        title="Profil sekolah"
        description="Informasi lengkap tentang identitas, sejarah, dan perkembangan SMA Nusantara Mandiri."
        breadcrumb={[{ label: 'Profil' }]}
        gambar={['/gambar/guru-2.webp', '/gambar/guru-1.webp', '/gambar/guru-6.webp']}
      />

      <section id="sejarah" className="lapis">
        <div className="lebar">
          <h2 className="judul-bagian">Perjalanan kami</h2>
          <Timeline />
        </div>
      </section>

      <section id="visi-misi" className="lapis lapis--toska">
        <div className="lebar visi">
          <div>
            <h2 className="judul-bagian">Visi</h2>
            <p className="visi-kalimat">Terwujudnya generasi unggul yang beriman, berilmu, berkarakter, dan berdaya saing global.</p>
          </div>
          <div>
            <h2 className="judul-bagian">Misi</h2>
            <ol>{misi.map((m) => <li key={m}>{m}</li>)}</ol>
          </div>
        </div>
      </section>

      <section id="struktur" className="lapis">
        <div className="lebar">
          <h2 className="judul-bagian">Struktur organisasi</h2>
          <div className="struktur">
            <p className="struktur-atas"><strong>{pimpinan.nama}</strong>{pimpinan.mapel}</p>
            <ul>
              {departemen.map((d) => (
                <li key={d}>
                  <h3>Departemen {d}</h3>
                  {guru.filter((g) => g.departemen === d).map((g) => <p key={g.id}><strong>{g.nama}</strong>{g.mapel}</p>)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="akreditasi" className="lapis lapis--kunyit">
        <div className="lebar prestasi">
          <div>
            <h2 className="judul-bagian">Akreditasi dan prestasi</h2>
            <p className="nilai-a" aria-hidden="true">A</p>
            <p><strong>Terakreditasi A</strong> BAN-S/M No. 123/BAN-SM/A/2026</p>
          </div>
          <table>
            <thead><tr><th scope="col">Tahun</th><th scope="col">Prestasi</th><th scope="col">Bidang</th></tr></thead>
            <tbody>
              {prestasi.map((p) => <tr key={p.prestasi}><td>{p.tahun}</td><th scope="row">{p.prestasi}</th><td>{p.bidang}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section id="fasilitas" className="lapis lapis--langit">
        <div className="lebar">
          <h2 className="judul-bagian">Keliling fasilitas sekolah</h2>
          <p className="pengantar">Tekan angka di gedung atau nama ruangannya untuk mendekat.</p>
          <KelilingSekolah />
        </div>
      </section>

      <section id="guru" className="lapis">
        <div className="lebar">
          <h2 className="judul-bagian">Guru dan staf pengajar</h2>
          <p className="pengantar">Tenaga pendidik profesional dan berpengalaman.</p>
          <DaftarGuru />
        </div>
      </section>
    </>
  )
}
