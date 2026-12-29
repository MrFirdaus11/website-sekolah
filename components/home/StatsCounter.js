'use client'

import { useInView } from '@/hooks/useInView'
import { useCountUp } from '@/hooks/useCountUp'
import { statistik } from '@/lib/data'

function Angka({ item, aktif }) {
  const n = useCountUp(item.value, aktif, 1400)
  return (
    <li>
      <strong>
        <span className="sr-saja">{item.value.toLocaleString('id-ID')}{item.suffix || ''}</span>
        <span aria-hidden="true">{(aktif ? n : item.value).toLocaleString('id-ID')}{item.suffix || ''}</span>
      </strong>
      {item.label}
    </li>
  )
}

export default function StatsCounter() {
  const [ref, inView] = useInView()
  return (
    <section className="angka" ref={ref} aria-label="Sekolah dalam angka">
      <ul>{statistik.map((s) => <Angka key={s.label} item={s} aktif={inView} />)}</ul>
    </section>
  )
}
