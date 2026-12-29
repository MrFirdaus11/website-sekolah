'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Ikon from './Ikon'

export default function Lightbox({ images, index, onClose }) {
  const [kini, setKini] = useState(index)
  const kotak = useRef(null)

  const geser = useCallback((arah) => setKini((k) => (k + arah + images.length) % images.length), [images.length])

  useEffect(() => {
    const d = kotak.current
    if (d && !d.open) d.showModal()
    function tekan(e) {
      if (e.key === 'ArrowLeft') geser(-1)
      if (e.key === 'ArrowRight') geser(1)
    }
    document.addEventListener('keydown', tekan)
    return () => document.removeEventListener('keydown', tekan)
  }, [geser])

  if (!images.length) return null
  const foto = images[kini]

  return (
    <dialog
      ref={kotak}
      className="layar-foto"
      aria-label={foto.caption}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <figure>
        <img src={foto.src} alt={foto.caption} />
        <figcaption>
          <span>{foto.caption}</span>
          <span>{kini + 1} dari {images.length}</span>
        </figcaption>
      </figure>
      <button type="button" className="layar-kiri" onClick={() => geser(-1)} aria-label="Foto sebelumnya"><Ikon nama="kiri" ukuran={28} /></button>
      <button type="button" className="layar-kanan" onClick={() => geser(1)} aria-label="Foto berikutnya"><Ikon nama="kanan" ukuran={28} /></button>
      <button type="button" className="layar-tutup" onClick={() => kotak.current.close()} aria-label="Tutup foto"><Ikon nama="tutup" ukuran={26} /></button>
    </dialog>
  )
}
