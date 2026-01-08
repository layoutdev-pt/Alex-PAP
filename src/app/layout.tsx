import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Covialvi Age - Imóveis Premium em Portugal',
  description: 'Descubra imóveis excecionais em Portugal. Apartamentos, moradias e terrenos premium com o melhor serviço imobiliário.',
  keywords: 'imóveis Portugal, apartamentos venda, moradias, terrenos, imobiliária',
  authors: [{ name: 'Covialvi Age' }],
  openGraph: {
    title: 'Covialvi Age - Imóveis Premium',
    description: 'Imóveis excecionais em Portugal com serviço personalizado.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-PT" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}