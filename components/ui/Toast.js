'use client'

import { useEffect } from 'react'
import Ikon from './Ikon'
import { useToastStore } from '@/store/useToastStore'

const ikon = { success: 'centang', error: 'tutup', warning: 'info', info: 'info' }

function ToastItem({ toast }) {
  const removeToast = useToastStore((s) => s.removeToast)

  useEffect(() => {
    const timer = setTimeout(() => removeToast(toast.id), 5000)
    return () => clearTimeout(timer)
  }, [toast.id, removeToast])

  return (
    <div className={`kabar kabar--${toast.type}`}>
      <Ikon nama={ikon[toast.type] || 'info'} />
      <p>{toast.message}</p>
      <button type="button" onClick={() => removeToast(toast.id)} aria-label="Tutup pesan"><Ikon nama="tutup" ukuran={18} /></button>
    </div>
  )
}

export default function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts)
  return (
    <div className="kabar-tempat" role="status">
      {toasts.map((t) => <ToastItem key={t.id} toast={t} />)}
    </div>
  )
}
