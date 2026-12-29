'use client'

import { cn } from '@/lib/utils'

export default function FilterBar({ categories, active, onChange, className, label = 'Saring' }) {
  return (
    <div className={cn('saring', className)} role="group" aria-label={label}>
      {['all', ...categories].map((k) => (
        <button key={k} type="button" aria-pressed={active === k} onClick={() => onChange(k)}>
          {k === 'all' ? 'Semua' : k}
        </button>
      ))}
    </div>
  )
}
