import './globals.css'
import './sekolah.css'
import ThemeProvider from '@/components/layout/ThemeProvider'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SearchModal from '@/components/layout/SearchModal'
import BackToTop from '@/components/layout/BackToTop'
import ToastContainer from '@/components/ui/Toast'
import { SKRIP_AWAL } from '@/lib/jam'

export const metadata = {
  metadataBase: new URL('https://website-sekolah-teal.vercel.app'),
  title: {
    default: 'SMA Nusantara Mandiri - Sekolah Unggul & Berkarya',
    template: '%s | SMA Nusantara Mandiri',
  },
  description:
    'SMA Nusantara Mandiri - Sekolah unggulan yang berkomitmen mencetak generasi berprestasi, berkarakter, dan siap menghadapi tantangan global.',
  openGraph: {
    title: 'SMA Nusantara Mandiri',
    description:
      'Sekolah unggulan yang berkomitmen mencetak generasi berprestasi, berkarakter, dan siap menghadapi tantangan global.',
    images: [{ url: '/gambar/og.jpg', width: 1200, height: 630 }],
    type: 'website',
    locale: 'id_ID',
  },
}

export const viewport = { themeColor: '#dff1f7' }

export default function RootLayout({ children }) {
  return (
    <html lang="id" data-jam="robotik" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SKRIP_AWAL }} />
        <link rel="preload" href="/fonts/schola.woff" as="font" type="font/woff" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/fira-400.woff" as="font" type="font/woff" crossOrigin="anonymous" />
      </head>
      <body>
        <ThemeProvider>
          <Navbar />
          <SearchModal />
          <main>{children}</main>
          <Footer />
          <BackToTop />
          <ToastContainer />
        </ThemeProvider>
      </body>
    </html>
  )
}
