import Link from 'next/link'
import Langit from '@/components/home/Langit'

export default function PageHeader({ title, description, breadcrumb = [], gambar = [], kecil = false }) {
  return (
    <section className={kecil ? 'judul judul--kecil' : 'judul'}>
      <Langit ringan />
      <div className="judul-isi">
        <div className="judul-teks">
          {breadcrumb.length > 0 && (
            <nav className="jejak" aria-label="Posisi halaman">
              <Link href="/">Beranda</Link>
              {breadcrumb.map((item) => (
                <span key={item.label}>
                  <i aria-hidden="true">/</i>
                  {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
                </span>
              ))}
            </nav>
          )}
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {gambar.length > 0 && (
          <div className={`judul-gambar judul-gambar--${gambar.length}`} aria-hidden="true">
            {gambar.map((g) => <img key={g} src={g} alt="" />)}
          </div>
        )}
      </div>
    </section>
  )
}
