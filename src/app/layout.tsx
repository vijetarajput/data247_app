import './globals.css'
import type { Metadata, Viewport } from 'next'
import { ReactNode } from 'react'
import { Inter, Montserrat } from 'next/font/google'
import localFont from 'next/font/local'

// Fonts are served from this site, so pages do not wait for another server.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
// The logo's typeface, used for headings.
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' })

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
  themeColor: '#16264f',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} ${icons.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
