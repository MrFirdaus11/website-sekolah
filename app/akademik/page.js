import PageHeader from '@/components/layout/PageHeader'
import Ikon from '@/components/ui/Ikon'
import { programStudi, agenda } from '@/lib/data'
import { formatDate } from '@/lib/utils'

export const metadata = { title: 'Akademik' }

const kurikulum = [
  { nama: 'IPA / MIPA', mapel: ['Matematika', 'Fisika', 'Kimia', 'Biologi', 'Bahasa Indonesia', 'Bahasa Inggris'] },
  { nama: 'IPS / IIS', mapel: ['Ekonomi', 'Geografi', 'Sosiologi', 'Sejarah', 'Matematika', 'Bahasa Indonesia'] },
]

const ekskul = [
  { kategori: 'Olahraga', warna: 'toska', isi: ['Basket', 'Futsal'] },
  { kategori: 'Akademik', warna: 'kunyit', isi: ['Robotik', 'Debat Bahasa Inggris', 'Jurnalistik'] },
  { kategori: 'Seni', warna: 'genteng', isi: ['Teater', 'Paduan Suara', 'Tari Tradisional'] },
  { kategori: 'Umum', warna: 'daun', isi: ['Pramuka', 'PMR'] },
]

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
const urut = [...agenda].sort((a, b) => a.tanggal.localeCompare(b.tanggal))

function rentang(a) {
  if (a.tanggal === a.tanggalAkhir) return formatDate(a.tanggal)
  return `${formatDate(a.tanggal).replace(/ \d{4}$/, '')} sampai ${formatDate(a.tanggalAkhir)}`
}

export default function AkademikPage() {
  return (
    <>
      <PageHeader
        title="Akademik"
        description="Informasi terkait program pendidikan, kurikulum, dan kegiatan akademik."
        breadcrumb={[{ label: 'Akademik' }]}
        gambar={['/gambar/alumni-3.webp', '/gambar/siswa.webp', '/gambar/alumni-4.webp']}
      />

      <section id="program-studi" className="lapis">
        <div className="lebar">
          <h2 className="judul-bagian">Program unggulan</h2>
          <div className="studi">
            {programStudi.map((p) => (
              <article key={p.id} className={`warna--${p.warna}`}>
                <img src={p.gambar} alt="" width="900" height="900" loading="lazy" />
                <div>
                  <h3>{p.nama}</h3>
                  <p>{p.deskripsi}</p>
                  <p><strong>Bisa menjadi</strong> {p.prospek.join(', ')}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="kurikulum" className="lapis lapis--toska">
        <div className="lebar kurikulum">
          <div>
            <h2 className="judul-bagian">Struktur kurikulum</h2>
            <p>Sekolah memakai Kurikulum Merdeka dengan pendekatan student-centered learning.</p>
            <a className="tombol tombol--kertas" href="/brosur-smanm.pdf" download><Ikon nama="unduh" ukuran={18} /> Download Brosur</a>
          </div>
          {kurikulum.map((k) => (
            <div key={k.nama} className="kurikulum-kelas">
              <h3>Kelas {k.nama}</h3>
              <ul>{k.mapel.map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section id="kalender" className="lapis">
        <div className="lebar">
          <h2 className="judul-bagian">Agenda akademik</h2>
          <ol className="agenda">
            {urut.map((a) => (
              <li key={a.id}>
                <time dateTime={a.tanggal}><b>{Number(a.tanggal.slice(8))}</b>{BULAN[Number(a.tanggal.slice(5, 7)) - 1]}</time>
                <div>
                  <h3>{a.nama}</h3>
                  <p>{a.deskripsi}</p>
                </div>
                <p className="agenda-kapan">{rentang(a)}<span>{a.kategori}</span></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="ekskul" className="lapis lapis--langit">
        <div className="lebar">
          <h2 className="judul-bagian">Kegiatan ekstrakurikuler</h2>
          <div className="ekskul">
            {ekskul.map((e) => (
              <div key={e.kategori} className={`warna--${e.warna}`}>
                <h3>{e.kategori}</h3>
                <ul>{e.isi.map((n) => <li key={n}>{n}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
