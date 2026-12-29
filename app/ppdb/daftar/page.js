'use client'

import { useEffect, useRef, useState } from 'react'
import PageHeader from '@/components/layout/PageHeader'
import Stepper from '@/components/ui/Stepper'
import Button from '@/components/ui/Button'
import Ikon from '@/components/ui/Ikon'
import { useFormStore } from '@/store/useFormStore'
import { useToastStore } from '@/store/useToastStore'
import { daftarPpdb } from '@/lib/kirim'
import { formatDate } from '@/lib/utils'

const PRIBADI = [
  { label: 'Nama Lengkap', name: 'nama', isi: 'name' },
  { label: 'NISN', name: 'nisn', mode: 'numeric', pattern: '[0-9]{10}', bantu: '10 angka' },
  { label: 'Tempat Lahir', name: 'tempatLahir' },
  { label: 'Tanggal Lahir', name: 'tanggalLahir', type: 'date' },
  { label: 'Jenis Kelamin', name: 'jenisKelamin', pilihan: ['Laki-laki', 'Perempuan'] },
  { label: 'No. HP', name: 'noHp', type: 'tel', isi: 'tel' },
  { label: 'Alamat', name: 'alamat', lebar: true, isi: 'street-address' },
  { label: 'Email', name: 'email', type: 'email', lebar: true, isi: 'email' },
]
const ORTU = [
  { label: 'Nama Ayah', name: 'namaAyah' },
  { label: 'Pekerjaan Ayah', name: 'pekerjaanAyah' },
  { label: 'Nama Ibu', name: 'namaIbu' },
  { label: 'Pekerjaan Ibu', name: 'pekerjaanIbu' },
  { label: 'Alamat Orang Tua', name: 'alamatOrtu', lebar: true },
  { label: 'No. HP Orang Tua', name: 'noHpOrtu', type: 'tel', lebar: true },
]
const DOKUMEN = [
  { label: 'Foto 3x4', name: 'foto' },
  { label: 'Ijazah / Rapot', name: 'ijazah' },
  { label: 'Akta Kelahiran', name: 'akta' },
  { label: 'Kartu Keluarga', name: 'kartuKeluarga' },
]
const JUDUL = ['Data Pribadi', 'Data Orang Tua', 'Upload Dokumen', 'Periksa dan Kirim']

function Kolom({ f, nilai, ubah }) {
  const sifat = { id: f.name, name: f.name, value: nilai, required: true, onChange: (e) => ubah(f.name, e.target.value) }
  return (
    <div className={f.lebar ? 'kolom kolom--lebar' : 'kolom'}>
      <label htmlFor={f.name}>{f.label}{f.bantu && <small> {f.bantu}</small>}</label>
      {f.pilihan ? (
        <select {...sifat}><option value="">Pilih</option>{f.pilihan.map((p) => <option key={p}>{p}</option>)}</select>
      ) : (
        <input {...sifat} type={f.type || 'text'} inputMode={f.mode} pattern={f.pattern} title={f.bantu} autoComplete={f.isi || 'off'} />
      )}
    </div>
  )
}

export default function DaftarPPDBPage() {
  const { step, setStep, dataPribadi, dataOrangTua, dokumen, updateField, resetForm } = useFormStore()
  const addToast = useToastStore((s) => s.addToast)
  const [hasil, setHasil] = useState(null)
  const [kirim, setKirim] = useState(false)
  const atas = useRef(null)
  const pertama = useRef(true)

  useEffect(() => {
    if (pertama.current) { pertama.current = false; return }
    atas.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [step, hasil])

  function pilihBerkas(name, file) {
    if (!file) return
    if (!/^(application\/pdf|image\/(jpeg|png))$/.test(file.type)) return addToast('Berkas harus PDF, JPG, atau PNG', 'error')
    if (file.size > 2 * 1024 * 1024) return addToast(`${file.name} lebih dari 2MB. Kecilkan dulu ukurannya.`, 'error')
    updateField('dokumen', name, file.name)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (step < 4) return setStep(step + 1)
    setKirim(true)
    try {
      const { data, lokal } = await daftarPpdb({ ...dataPribadi, ...dataOrangTua })
      setHasil({ no: data.noRegistrasi, nama: dataPribadi.nama, lokal })
      addToast('Pendaftaran berhasil dikirim!', 'success')
    } catch (error) {
      addToast(error.message, 'error')
    } finally {
      setKirim(false)
    }
  }

  if (hasil) {
    return (
      <>
        <PageHeader kecil title="Pendaftaran berhasil" description="Terima kasih telah mendaftar di SMA Nusantara Mandiri" breadcrumb={[{ label: 'PPDB', href: '/ppdb' }, { label: 'Pendaftaran' }]} gambar={['/gambar/sma.webp']} />
        <section className="lapis" ref={atas}>
          <div className="sempit bukti">
            <p>Nomor registrasi {hasil.nama}</p>
            <strong className="bukti-nomor">{hasil.no}</strong>
            <p>Simpan nomor ini untuk mengecek status pendaftaran.</p>
            {hasil.lokal && <p className="catatan">Ini website contoh. Datanya hanya tersimpan di perangkat ini, belum terkirim ke sekolah.</p>}
            <div className="bukti-tombol no-print">
              <Button onClick={() => window.print()}><Ikon nama="cetak" ukuran={18} /> Cetak Bukti</Button>
              <Button variant="garis" href="/ppdb/cek-status">Cek Status</Button>
              <Button variant="polos" onClick={() => { resetForm(); setHasil(null) }}>Daftar Lagi</Button>
            </div>
          </div>
        </section>
      </>
    )
  }

  const bagian = step === 1 ? 'dataPribadi' : 'dataOrangTua'
  const nilai = step === 1 ? dataPribadi : dataOrangTua

  return (
    <>
      <PageHeader kecil title="Form pendaftaran online" description="Isi data dengan lengkap dan benar" breadcrumb={[{ label: 'PPDB', href: '/ppdb' }, { label: 'Pendaftaran' }]} gambar={['/gambar/smp.webp']} />
      <section className="lapis" ref={atas}>
        <div className="sempit">
          <Stepper currentStep={step} />
          <form onSubmit={handleSubmit} className="lembar">
            <h2>{JUDUL[step - 1]}</h2>

            {step < 3 && (
              <div className="kolom-kisi">
                {(step === 1 ? PRIBADI : ORTU).map((f) => (
                  <Kolom key={f.name} f={f} nilai={nilai[f.name] || ''} ubah={(n, v) => updateField(bagian, n, v)} />
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="unggah">
                {DOKUMEN.map((d) => (
                  <label key={d.name} className={dokumen[d.name] ? 'is-isi' : undefined}>
                    <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => pilihBerkas(d.name, e.target.files[0])} />
                    <Ikon nama={dokumen[d.name] ? 'centang' : 'unggah'} ukuran={26} />
                    <strong>{d.label}</strong>
                    <span>{dokumen[d.name] || 'Maks. 2MB (PDF/JPG/PNG)'}</span>
                  </label>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="periksa">
                {[['Data Pribadi', PRIBADI, dataPribadi, 1], ['Data Orang Tua', ORTU, dataOrangTua, 2]].map(([j, daftar, isi, ke]) => (
                  <div key={j}>
                    <h3>{j} <button type="button" onClick={() => setStep(ke)}>Ubah</button></h3>
                    <dl>{daftar.map((f) => <div key={f.name}><dt>{f.label}</dt><dd>{(f.type === 'date' && isi[f.name] ? formatDate(isi[f.name]) : isi[f.name]) || '-'}</dd></div>)}</dl>
                  </div>
                ))}
                <div>
                  <h3>Dokumen <button type="button" onClick={() => setStep(3)}>Ubah</button></h3>
                  <dl>{DOKUMEN.map((d) => <div key={d.name}><dt>{d.label}</dt><dd>{dokumen[d.name] || 'Belum dipilih'}</dd></div>)}</dl>
                </div>
                <p className="kecil">Dengan mengirim formulir ini, Anda menyetujui syarat dan ketentuan yang berlaku.</p>
              </div>
            )}

            <div className="lembar-bawah">
              {step > 1 && <Button type="button" variant="garis" onClick={() => setStep(step - 1)}>Sebelumnya</Button>}
              <Button type="submit" disabled={kirim}>{step < 4 ? 'Selanjutnya' : kirim ? 'Mengirim…' : 'Kirim Pendaftaran'}</Button>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
