import Link from 'next/link'
import Ikon from '@/components/ui/Ikon'
import { SITE_CONFIG } from '@/lib/constants'

const HALAMAN = [
  ['Beranda', '/'], ['Profil', '/profil'], ['Akademik', '/akademik'], ['PPDB', '/ppdb'],
  ['Berita', '/berita'], ['Galeri', '/galeri'], ['Kontak', '/kontak'], ['Alumni', '/alumni'],
]
const INFORMASI = [
  ['Sejarah', '/profil#sejarah'], ['Visi & Misi', '/profil#visi-misi'], ['Fasilitas', '/profil#fasilitas'],
  ['Tenaga Pengajar', '/profil#guru'], ['Ekstrakurikuler', '/akademik#ekskul'], ['Kalender Akademik', '/akademik#kalender'],
]
const SOSIAL = [
  ['Instagram', SITE_CONFIG.social.instagram], ['YouTube', SITE_CONFIG.social.youtube],
  ['Facebook', SITE_CONFIG.social.facebook], ['TikTok', SITE_CONFIG.social.tiktok],
]

export default function Footer() {
  const { contact } = SITE_CONFIG
  return (
    <footer className="kaki">
      <div className="kaki-isi">
        <div className="kaki-merek">
          <Link href="/"><img src="/gambar/logo.webp" alt="" width="64" height="64" loading="lazy" /><span>{SITE_CONFIG.name}</span></Link>
          <p>{SITE_CONFIG.description}</p>
        </div>
        <nav aria-label="Halaman">
          <h2>Halaman</h2>
          <ul>{HALAMAN.map(([n, h]) => <li key={h}><Link href={h}>{n}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Informasi">
          <h2>Informasi</h2>
          <ul>{INFORMASI.map(([n, h]) => <li key={h}><Link href={h}>{n}</Link></li>)}</ul>
        </nav>
        <div>
          <h2>Hubungi kami</h2>
          <ul className="kaki-kontak">
            <li><a href={contact.maps} target="_blank" rel="noopener noreferrer"><Ikon nama="peta" ukuran={18} />{contact.address}</a></li>
            <li><a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}><Ikon nama="telepon" ukuran={18} />{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`}><Ikon nama="surat" ukuran={18} />{contact.email}</a></li>
            <li><a href={`https://wa.me/${contact.whatsapp.replace('+', '')}`} target="_blank" rel="noopener noreferrer"><Ikon nama="obrolan" ukuran={18} />{contact.whatsapp}</a></li>
          </ul>
        </div>
      </div>
      <div className="kaki-bawah">
        <p>© {new Date().getFullYear()} {SITE_CONFIG.name}</p>
        <ul>{SOSIAL.map(([n, h]) => <li key={n}><a href={h} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul>
      </div>
    </footer>
  )
}
