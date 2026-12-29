'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'

export default function Button({ children, variant = 'primary', size = 'md', className, href, ...props }) {
  const kelas = cn('tombol', `tombol--${variant}`, size !== 'md' && `tombol--${size}`, className)
  if (href) return <Link href={href} className={kelas} {...props}>{children}</Link>
  return <button className={kelas} {...props}>{children}</button>
}
