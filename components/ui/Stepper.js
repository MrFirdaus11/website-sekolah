'use client'

import Ikon from './Ikon'
import { cn } from '@/lib/utils'

const steps = ['Data Pribadi', 'Data Orang Tua', 'Upload Dokumen', 'Periksa dan Kirim']

export default function Stepper({ currentStep }) {
  return (
    <ol className="tahap">
      {steps.map((label, i) => {
        const n = i + 1
        return (
          <li key={label} className={cn(n === currentStep && 'is-kini', n < currentStep && 'is-lewat')} aria-current={n === currentStep ? 'step' : undefined}>
            <span>{n < currentStep ? <Ikon nama="centang" ukuran={18} tebal={2.6} /> : n}</span>
            {label}
          </li>
        )
      })}
    </ol>
  )
}
