import type { Metadata, Viewport } from 'next'
import { Anybody, Figtree } from 'next/font/google'
import { name, unlisted } from './content'
import './recap.css'

const display = Anybody({ subsets: ['latin'], axes: ['wdth'], variable: '--display' })
const body = Figtree({ subsets: ['latin'], variable: '--body' })

export const metadata: Metadata = {
  metadataBase: new URL('https://2026.mingliang.dev'),
  alternates: { canonical: '/' },
  title: `${name}’s 2026`,
  description: 'A year in 365 tiles, one for each day.',
  robots: unlisted ? { index: false } : undefined,
}

export const viewport: Viewport = { themeColor: '#eceef2' }

// Each year has its own root layout, so 2027 can look nothing like this one.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  )
}
