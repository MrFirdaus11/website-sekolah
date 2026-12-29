'use client'

import { useState } from 'react'
import PageHeader from '@/components/layout/PageHeader'
import Button from '@/components/ui/Button'
import { useToastStore } from '@/store/useToastStore'
import { kirim } from '@/lib/kirim'
import { alumniData } from '@/lib/data'

const KOSONG = { nama: '', angkatan: '', email: '', noHp: '', pekerjaan: '' }
const WARNA = ['toska', 'kunyit', 'genteng', 'daun']

export default function AlumniPage() {
  const addToast = useToastStore((s) => s.addToast)
  const [form, setForm] = useState(KOSONG)
  const [memuat, setMemuat] = useState(false)
  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setMemuat(true)
    try {
      const { lokal } = await kirim('/api/alumni', form)
      if (lokal) addToast('Ini website contoh, jadi datanya belum terkirim ke sekolah.', 'info')
      else addToast('Data berhasil dikirim! Terima kasih telah mendaftar sebagai alumni.', 'success')
      setForm(KOSONG)
    } catch (error) {
      addToast(error.message, 'error')
    } finally {
      setMemuat(false)
    }
  }

  return (
    <>
      <PageHeader title="Alumni" description="Menjaga koneksi dan membangun komunitas alumni SMA Nusantara Mandiri" breadcrumb={[{ label: 'Alumni' }]} gambar={['/gambar/alumni-4.webp', '/gambar/alumni-1.webp', '/gambar/alumni-6.webp']} />

      <section className="lapis">
        <div className="lebar">
          <h2 className="judul-bagian">Mereka pernah sekolah di sini</h2>
          <ul className="orang orang--alumni">
            {alumniData.map((a) => (
              <li key={a.id}>
                <div className={`orang-foto warna--${WARNA[a.id % 4]}`}><img src={a.foto} alt="" width="640" height="640" loading="lazy" /></div>
                <div>
                  <h3>{a.nama}</h3>
                  <p><strong>{a.karir}</strong> Angkatan {a.angkatan}</p>
                  <p className="orang-kata">{a.testimoni}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lapis lapis--toska">
        <div className="lebar daftar-alumni">
          <div>
            <h2 className="judul-bagian">Daftar alumni</h2>
            <p>Tetap terhubung dengan almamater tercinta.</p>
          </div>
          <form onSubmit={handleSubmit} className="lembar">
            <div className="kolom-kisi">
              <div className="kolom kolom--lebar"><label htmlFor="nama">Nama Lengkap</label><input id="nama" name="nama" required value={form.nama} onChange={ubah} autoComplete="name" /></div>
              <div className="kolom"><label htmlFor="angkatan">Tahun Lulus <small>boleh kosong</small></label><input id="angkatan" name="angkatan" type="number" min="2003" max="2100" value={form.angkatan} onChange={ubah} /></div>
              <div className="kolom"><label htmlFor="noHp">No. HP <small>boleh kosong</small></label><input id="noHp" name="noHp" type="tel" value={form.noHp} onChange={ubah} autoComplete="tel" /></div>
              <div className="kolom kolom--lebar"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required value={form.email} onChange={ubah} autoComplete="email" /></div>
              <div className="kolom kolom--lebar"><label htmlFor="pekerjaan">Pekerjaan Saat Ini <small>boleh kosong</small></label><input id="pekerjaan" name="pekerjaan" value={form.pekerjaan} onChange={ubah} /></div>
            </div>
            <div className="lembar-bawah"><Button type="submit" disabled={memuat}>{memuat ? 'Mengirim…' : 'Daftar Alumni'}</Button></div>
          </form>
        </div>
      </section>
    </>
  )
}
