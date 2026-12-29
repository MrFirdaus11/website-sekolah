'use client'

import { useState } from 'react'
import { testimoni } from '@/lib/data'
import { cn } from '@/lib/utils'

export default function TestimonialSlider() {
  const [kini, setKini] = useState(0)

  return (
    <section className="kata">
      <div className="kepala-bagian">
        <h2>Apa kata mereka</h2>
        <p>Pengalaman dan kesan dari alumni, orang tua, dan mitra sekolah.</p>
      </div>
      <div className="kata-panggung" data-kini={kini}>
        <div className="kata-balon" aria-live="polite">
          {testimoni.map((t, i) => (
            <blockquote key={t.id} className={cn(i === kini && 'is-kini')} aria-hidden={i !== kini}>
              <p>{t.quote}</p>
              <footer><strong>{t.nama}</strong> {t.peran}</footer>
            </blockquote>
          ))}
        </div>
        <div className="kata-orang" role="group" aria-label="Pilih siapa yang bercerita">
          {testimoni.map((t, i) => (
            <button key={t.id} type="button" aria-pressed={i === kini} aria-label={`Cerita ${t.nama}, ${t.peran}`} onClick={() => setKini(i)}>
              <img src={t.avatar} alt="" width="640" height="640" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
