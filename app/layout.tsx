import type { Metadata } from 'next'
import { Inter, Poppins, Satoshi } from 'next/font/google'
import './globals.css'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })
const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins'
})
const satoshi = Satoshi({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700'],
  variable: '--font-satoshi'
})

export const metadata: Metadata = {
  title: 'Olukoju BestChoice - Social Media Strategist',
  description: 'I turn scrolls into sales. Professional social media strategy and management for beauty, food, real-estate & personal brands.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Satoshi:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={`${poppins.variable} ${satoshi.variable} font-satoshi bg-gray-50 dark:bg-gray-900`}>
        {children}
        <Script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js" strategy="lazyOnload" />
        <Script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js" strategy="lazyOnload" />
      </body>
    </html>
  )
}