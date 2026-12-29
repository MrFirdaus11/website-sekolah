'use client'

import { useEffect, useState } from 'react'

const persyaratan = [
  'Fotokopi Ijazah/SKHU sementara (legalisir)',
  'Fotokopi Akta Kelahiran',
  'Fotokopi Kartu Keluarga',
  'Pas foto 3x4 (4 lembar)',
  'Rapor semester 1-5',
  'Surat rekomendasi dari sekolah asal (jika ada)',
  'Sertifikat prestasi (jika ada)',
]
const KUNCI = 'smanm-syarat'

// Daftar syarat yang bisa dicentang. Centangnya diingat di perangkat ini.
export default function SyaratDaftar() {
  const [siap, setSiap] = useState([])

  useEffect(() => {
    try { setSiap(JSON.parse(localStorage.getItem(KUNCI)) || []) } catch {}
  }, [])

  function ganti(i) {
    const baru = siap.includes(i) ? siap.filter((x) => x !== i) : [...siap, i]
    setSiap(baru)
    try { localStorage.setItem(KUNCI, JSON.stringify(baru)) } catch {}
  }

  return (
    <div className="centang">
      <p role="status">{siap.length ? `${siap.length} dari ${persyaratan.length} sudah siap` : 'Centang berkas yang sudah kamu siapkan'}</p>
      {persyaratan.map((p, i) => (
        <label key={p}><input type="checkbox" checked={siap.includes(i)} onChange={() => ganti(i)} /><span>{p}</span></label>
      ))}
    </div>
  )
}
