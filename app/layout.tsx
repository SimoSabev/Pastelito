import type { Metadata } from 'next'
import { Playfair_Display, Nunito } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { LangProvider } from '@/components/i18n/LangProvider'

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-playfair',
  display: 'swap',
})

const nunito = Nunito({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-nunito',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Пастелито | Автентични сладкиши и торти — Варна',
  description: 'Пресни кроасани, еклери, сладкиши и торти по поръчка от Варна. Поръчайте чрез WhatsApp.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="bg" className={`${playfair.variable} ${nunito.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Inter+Tight:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-cream overflow-x-hidden">
        <LangProvider>
          <div className="grain-overlay" aria-hidden />
          <Header />
          <main className="min-h-screen pt-20">
            {children}
          </main>
          <Footer />
          <Toaster
            position="top-right"
            richColors
            toastOptions={{
              style: { fontFamily: 'var(--font-nunito)' }
            }}
          />
        </LangProvider>
      </body>
    </html>
  )
}
