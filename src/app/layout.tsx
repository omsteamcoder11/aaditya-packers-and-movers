import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' })

export const metadata: Metadata = {
  title: 'Aaditya Packers & Movers',
  description: 'Safe and Secure Moving Services in Chennai',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={archivo.variable}>
        <Navbar />
        <main style={{ paddingTop: 'var(--navbar-h)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}