import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'भगवद गीता - अध्याय 1, श्लोक 1',
  description: 'Bhagavad Gita Chapter 1, Verse 1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  )
}
