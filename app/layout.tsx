import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz', 'SOFT', 'WONK'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
})

const title = 'Psycho-Assess Consulting — Études d’impact social & environnemental · Gabon'
const description =
  'Cabinet d’études d’impact social et environnemental basé à Libreville. Nous produisons une donnée objective — études descriptives, bases de données géoréférencées — pour piloter la RSE en alignement avec les 17 ODD de l’ONU.'

export const metadata: Metadata = {
  // TODO déploiement : remplacer par le domaine réel avant mise en production.
  metadataBase: new URL('https://psycho-assess-consulting.example'),
  title,
  description,
  applicationName: 'Psycho-Assess Consulting',
  keywords: [
    'études d’impact',
    'étude d’impact environnemental',
    'RSE',
    'ODD',
    'Gabon',
    'Libreville',
    'développement durable',
    'cartographie géoréférencée',
    'responsabilité sociétale des entreprises',
  ],
  authors: [{ name: 'Psycho-Assess Consulting' }],
  openGraph: {
    title,
    description,
    siteName: 'Psycho-Assess Consulting',
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#ee5a24',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${inter.variable} ${plexMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          Aller au contenu principal
        </a>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
