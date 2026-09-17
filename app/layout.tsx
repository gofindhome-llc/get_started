import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['700', '800'],
})

export const metadata: Metadata = {
  title: 'GoFindWealth | Fill the Gap | Chubb Supplemental Benefits – South Louisiana',
  description:
    'Chubb supplemental benefits for South Louisiana small businesses. Accident, hospitalization, cancer, critical illness, disability & life coverage that pays cash directly to your employees — at little or no cost to you.',
  generator: 'v0.app',
  verification: {
    other: {
      'openai-site-verification': 'B3TFT5sxkGiuJDSdZCyqqP',
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0d1f3c',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
