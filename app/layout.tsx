import './globals.css'
import type { Metadata } from 'next'
import { Nunito } from 'next/font/google'

const nunito = Nunito({ 
  subsets: ['latin'],
  display: 'swap',
})
export const metadata: Metadata = {
  title: 'M3X Restaurant - A Verdadeira Experiência Mexicana',
  description: 'Descubra os sabores autênticos da culinária mexicana no M3X Restaurant.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={nunito.className}>
      <body>{children}</body>
    </html>
  )
}
