'use client'

import { useState } from 'react'
import PageHeader from '@/components/layout/PageHeader'
import Accordion from '@/components/ui/Accordion'
import Button from '@/components/ui/Button'
import Ikon from '@/components/ui/Ikon'
import { SITE_CONFIG } from '@/lib/constants'
import { faq } from '@/lib/data'
import { kirim } from '@/lib/kirim'
import { useToastStore } from '@/store/useToastStore'

const KOSONG = { nama: '', email: '', kategori: '', pesan: '' }
const { contact, social } = SITE_CONFIG

export default function KontakPage() {
  const [form, setForm] = useState(KOSONG)
  const [memuat, setMemuat] = useState(false)
  const addToast = useToastStore((s) => s.addToast)
  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setMemuat(true)
    try {
      const { lokal } = await kirim('/api/kontak', form)
      if (lokal) addToast('Ini website contoh, jadi pesannya belum terkirim ke sekolah.', 'info')
      else addToast('Pesan berhasil dikirim! Kami akan merespon dalam 1x24 jam.', 'success')
      setForm(KOSONG)
    } catch (error) {
      addToast(error.message, 'error')
    } finally {
      setMemuat(false)
    }
  }

  return (
    <>
      <PageHeader title="Hubungi kami" description="Kami siap membantu Anda. Silakan hubungi kami melalui berbagai kanal berikut." breadcrumb={[{ label: 'Kontak' }]} gambar={['/gambar/guru-8.webp']} />

      <section className="lapis">
        <div className="lebar kontak">
          <div>
            <ul className="kontak-daftar">
              <li><a href={`https://wa.me/${contact.whatsapp.replace('+', '')}`} target="_blank" rel="noopener noreferrer"><Ikon nama="obrolan" ukuran={24} /><span>WhatsApp<strong>{contact.whatsapp}</strong></span></a></li>
              <li><a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}><Ikon nama="telepon" ukuran={24} /><span>Telepon<strong>{contact.phone}</strong></span></a></li>
              <li><a href={`mailto:${contact.email}`}><Ikon nama="surat" ukuran={24} /><span>Email<strong>{contact.email}</strong></span></a></li>
              <li><a href={contact.maps} target="_blank" rel="noopener noreferrer"><Ikon nama="peta" ukuran={24} /><span>Alamat, buka di Google Maps<strong>{contact.address}</strong></span></a></li>
            </ul>
            <div className="kontak-jam">
              <h2>Jam operasional</h2>
              <dl>
                <div><dt>Senin sampai Jumat</dt><dd>07.00 - 16.00 WIB</dd></div>
                <div><dt>Sabtu</dt><dd>07.00 - 12.00 WIB</dd></div>
              </dl>
            </div>
            <p className="kontak-sosial">
              Ikuti kami di <a href={social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>, <a href={social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>, <a href={social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>, dan <a href={social.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="lembar">
            <h2>Kirim pesan</h2>
            <div className="kolom-kisi">
              <div className="kolom"><label htmlFor="nama">Nama Lengkap</label><input id="nama" name="nama" required value={form.nama} onChange={ubah} autoComplete="name" /></div>
              <div className="kolom"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required value={form.email} onChange={ubah} autoComplete="email" /></div>
              <div className="kolom kolom--lebar">
                <label htmlFor="kategori">Kategori <small>boleh dikosongkan</small></label>
                <select id="kategori" name="kategori" value={form.kategori} onChange={ubah}>
                  <option value="">Pilih kategori</option>
                  {['Informasi Pendaftaran', 'Informasi Akademik', 'Kerjasama & Mitra', 'Pengaduan & Saran', 'Lainnya'].map((k) => <option key={k}>{k}</option>)}
                </select>
              </div>
              <div className="kolom kolom--lebar"><label htmlFor="pesan">Pesan</label><textarea id="pesan" name="pesan" rows={5} required value={form.pesan} onChange={ubah} /></div>
            </div>
            <div className="lembar-bawah"><Button type="submit" disabled={memuat}>{memuat ? 'Mengirim…' : 'Kirim Pesan'}</Button></div>
          </form>
        </div>
      </section>

      <section className="lapis lapis--langit">
        <div className="lebar tanya-lebar">
          <div>
            <h2 className="judul-bagian">Pertanyaan umum</h2>
            <p className="pengantar">Temukan jawaban cepat untuk pertanyaan Anda.</p>
          </div>
          <Accordion items={faq} />
        </div>
      </section>
    </>
  )
}
