import { mitra } from '@/lib/data'

export default function Partners() {
  if (!mitra.length) return null
  return (
    <section className="mitra">
      <h2>Institusi mitra</h2>
      <div className="mitra-jalan">
        {[0, 1].map((n) => (
          <ul key={n} aria-hidden={n === 1 || undefined}>
            {mitra.map((m) => <li key={m}>{m}</li>)}
          </ul>
        ))}
      </div>
    </section>
  )
}
