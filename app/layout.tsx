import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jasa Pengiriman Pasir & Material Bangunan Solo Raya',
  description:
    'Melayani pengiriman pasir, batu sungai, batu split, tanah urug, sirtu, dan kebutuhan material proyek untuk area Solo Raya dengan armada dump truck siap jalan. Respon cepat via WhatsApp.',
  keywords:
    'pengiriman pasir Solo, material bangunan Solo Raya, dump truck Solo, pasir bangunan Sukoharjo, batu split Karanganyar',
  openGraph: {
    title: 'Jasa Pengiriman Pasir & Material Bangunan Solo Raya',
    description:
      'Pengiriman cepat material bangunan ke seluruh area Solo Raya. Pasir, batu split, tanah urug, sirtu siap antar ke lokasi.',
    type: 'website',
    locale: 'id_ID',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
