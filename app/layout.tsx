import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadataBase = new URL('https://aw3d.com.br')

export const metadata: Metadata = {
  title: 'AW3D — Arte de criar em 3D | Impressão 3D Personalizada, Colecionáveis e Decoração',
  description: 'Transformamos suas ideias em peças 3D reais. Impressão 3D personalizada, colecionáveis geek, decoração, utilidades e prototipagem. Peça seu orçamento no WhatsApp!',
  keywords: ['impressão 3D', 'personalizados', 'colecionáveis', 'decoração 3D', 'prototipagem', 'AW3D', 'impressão 3D Brasil'],
  authors: [{ name: 'AW3D' }],
  creator: 'AW3D',
  publisher: 'AW3D',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://aw3d.com.br',
    siteName: 'AW3D — Arte de criar em 3D',
    title: 'AW3D — Arte de criar em 3D | Impressão 3D Personalizada',
    description: 'Transformamos suas ideias em peças 3D reais. Impressão 3D personalizada, colecionáveis geek, decoração e utilidades.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'AW3D - Impressão 3D Personalizada',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AW3D — Arte de criar em 3D',
    description: 'Transformamos suas ideias em peças 3D reais.',
    images: ['/og-image.svg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: '#050B14',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jakarta.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon-192.svg" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="font-sans antialiased bg-background text-slate-100">
        {children}
      </body>
    </html>
  )
}