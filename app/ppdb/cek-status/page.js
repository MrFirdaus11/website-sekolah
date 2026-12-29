'use client'

import { useState } from 'react'
import PageHeader from '@/components/layout/PageHeader'
import Button from '@/components/ui/Button'
import Ikon from '@/components/ui/Ikon'
import { cekPpdb } from '@/lib/kirim'
import { cn } from '@/lib/utils'

const tahap = ['Terdaftar', 'Verifikasi', 'Seleksi', 'Diterima']

export default function CekStatusPage() {
  const [noReg, setNoReg] = useState('')
  const [memuat, setMemuat] = useState(false)
  const [hasil, setHasil] = useState(null)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setMemuat(true)
    setError('')
    try {
      setHasil(await cekPpdb(noReg))
    } catch (err) {
      setError(err.message)
    } finally {
      setMemuat(false)
    }
  }

  const status = (hasil?.data.status || '').toLowerCase()
  const ditolak = status === 'ditolak'
  const kini = Math.max(0, tahap.findIndex((t) => t.toLowerCase() === status))

  return (
    <>
      <PageHeader kecil title="Cek status pendaftaran" description="Masukkan nomor registrasi untuk melihat status pendaftaran Anda" breadcrumb={[{ label: 'PPDB', href: '/ppdb' }, { label: 'Cek Status' }]} gambar={['/gambar/sma.webp']} />
      <section className="lapis">
        <div className="sempit">
          {!hasil ? (
            <form onSubmit={handleSubmit} className="lembar">
              <div className="kolom">
                <label htmlFor="noreg">Nomor registrasi</label>
                <input id="noreg" value={noReg} onChange={(e) => setNoReg(e.target.value)} placeholder="Contoh: PPDB-ABC123" required autoCapitalize="characters" aria-invalid={!!error} aria-describedby={error ? 'noreg-salah' : undefined} />
              </div>
              {error && <p className="salah" id="noreg-salah" role="alert">{error}. Periksa lagi nomor di bukti pendaftaranmu.</p>}
              <div className="lembar-bawah"><Button type="submit" disabled={memuat}>{memuat ? 'Memeriksa…' : 'Cek Status'}</Button></div>
            </form>
          ) : (
            <div className="lembar">
              <h2>{hasil.data.nama}</h2>
              <p>Nomor {hasil.data.noRegistrasi}</p>
              {ditolak ? (
                <p className="salah">Maaf, pendaftaran Anda ditolak.</p>
              ) : (
                <ol className="status">
                  {tahap.map((t, i) => (
                    <li key={t} className={cn(i < kini && 'is-lewat', i === kini && 'is-kini')}>
                      <span>{i < kini ? <Ikon nama="centang" ukuran={18} /> : i + 1}</span>
                      <div><strong>{t}</strong>{i < kini ? 'Selesai' : i === kini ? 'Sedang diproses' : 'Menunggu'}</div>
                    </li>
                  ))}
                </ol>
              )}
              <div className="lembar-bawah"><Button variant="garis" onClick={() => { setHasil(null); setNoReg('') }}>Cek nomor lain</Button></div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
