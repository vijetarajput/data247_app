import './globals.css'
import type { Metadata, Viewport } from 'next'
import { ReactNode } from 'react'
import { connection } from 'next/server'
import { Inter } from 'next/font/google'
import localFont from 'next/font/local'

// Fonts are served from this site, so pages do not wait for another server.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

// Holds only the icons in use (5 KB, the full set is 318 KB).
// To use a new icon, follow src/app/fonts/README.md.
const icons = localFont({
  src: './fonts/material-symbols.woff2',
  variable: '--font-icons',
  display: 'block',
})

export const metadata: Metadata = {
  title: {
    default: 'DATA247 — Learn Data Analytics',
    template: '%s | DATA247',
  },
  description:
    'Data analytics notes, MCQs and video lectures in Hindi and English: SQL, Python, Excel and Power BI.',
  metadataBase: new URL('https://data247.co.in'),
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Every page is built per request, because its scripts carry the nonce from src/proxy.ts.
  await connection()

  return (
    <html lang="en" className={`${inter.variable} ${icons.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
