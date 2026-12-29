'use client'

import { useState } from 'react'
import Ikon from './Ikon'
import { cn } from '@/lib/utils'

export default function Accordion({ items, className }) {
  const [buka, setBuka] = useState(items[0]?.id ?? null)

  return (
    <div className={cn('tanya', className)}>
      {items.map((item) => {
        const aktif = buka === item.id
        return (
          <div key={item.id} className={cn('tanya-butir', aktif && 'is-buka')}>
            <h3>
              <button
                type="button"
                aria-expanded={aktif}
                aria-controls={`jawab-${item.id}`}
                onClick={() => setBuka(aktif ? null : item.id)}
              >
                {item.pertanyaan}
                <Ikon nama="bawah" ukuran={22} />
              </button>
            </h3>
            <div className="tanya-isi" id={`jawab-${item.id}`} inert={!aktif}>
              <div><p>{item.jawaban}</p></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
