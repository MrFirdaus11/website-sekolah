// Langit, matahari, bintang, dan awan. Warnanya mengikuti data-jam di <html>.
export default function Langit({ ringan = false }) {
  return (
    <div className="langit" aria-hidden="true">
      <div className="bintang" />
      <div className="surya" />
      <img className="awan awan-1" src="/gambar/awan-1.webp" alt="" />
      <img className="awan awan-2" src="/gambar/awan-2.webp" alt="" />
      {!ringan && <img className="awan awan-3" src="/gambar/awan-1.webp" alt="" />}
      <div className="lintasan"><img src="/gambar/pesawat.webp" alt="" /></div>
    </div>
  )
}
