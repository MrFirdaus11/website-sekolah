import Link from 'next/link'
import Ikon from '@/components/ui/Ikon'
import { beritaAwal } from '@/lib/data'
import { formatDate } from '@/lib/utils'

export function KertasBerita({ item, besar }) {
  return (
    <article className={besar ? 'kertas kertas--besar' : 'kertas'}>
      <Link href={`/berita/${item.slug}`}>
        <img src={item.thumbnail} alt="" loading="lazy" width="800" height="560" />
        <span className="kertas-info"><b>{item.kategori}</b> {formatDate(item.createdAt)}</span>
        <h3>{item.judul}</h3>
        <p>{item.excerpt}</p>
      </Link>
    </article>
  )
}

export default function NewsSection() {
  return (
    <section className="mading">
      <div className="mading-isi">
        <div className="kepala-bagian">
          <h2>Berita dari sekolah</h2>
          <p>Ikuti perkembangan terbaru dari berbagai kegiatan dan informasi di SMA Nusantara Mandiri.</p>
        </div>
        <div className="mading-kertas">
          {beritaAwal.slice(0, 3).map((b, i) => <KertasBerita key={b.id} item={b} besar={i === 0} />)}
        </div>
        <Link href="/berita" className="tombol tombol--kertas">Semua berita <Ikon nama="panah" ukuran={18} /></Link>
      </div>
    </section>
  )
}
