// Mengirim formulir ke API. Kalau servernya tidak punya database (seperti di versi demo),
// datanya disimpan di perangkat pengunjung supaya alurnya tetap bisa dicoba.
const KUNCI = 'smanm-ppdb'

function baca() {
  try { return JSON.parse(localStorage.getItem(KUNCI)) || [] } catch { return [] }
}

function tulis(data) {
  try { localStorage.setItem(KUNCI, JSON.stringify(data)) } catch {}
}

export async function kirim(url, isi) {
  let res
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(isi),
    })
  } catch {
    return { lokal: true }
  }
  if (res.ok) return { data: (await res.json()).data }
  if (res.status >= 500 || res.status === 404 || res.status === 405) return { lokal: true }
  const json = await res.json().catch(() => ({}))
  throw new Error(json.error || 'Gagal mengirim')
}

export async function daftarPpdb(isi) {
  const hasil = await kirim('/api/ppdb', isi)
  if (!hasil.lokal) return hasil
  const noRegistrasi = `PPDB-${Date.now().toString(36).toUpperCase()}`
  const data = { nama: isi.nama, noRegistrasi, status: 'Terdaftar' }
  tulis([...baca(), data])
  return { data, lokal: true }
}

export async function cekPpdb(noReg) {
  const no = noReg.trim().toUpperCase()
  const lokal = baca().find((d) => d.noRegistrasi === no)
  if (lokal) return { data: lokal, lokal: true }
  const hasil = await kirim('/api/ppdb/cek-status', { noRegistrasi: no })
  if (hasil.lokal || !hasil.data) throw new Error('Nomor registrasi tidak ditemukan')
  return hasil
}
