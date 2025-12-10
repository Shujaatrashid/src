// app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Walnut Creek Resort & Hotel | Luxury Mountain Retreat in Leepa Valley, AJK',
  description: 'Experience nature\'s harmony in every creek and peak at Walnut Creek Resort. Luxury accommodations in Lipa Valley, Leepa Valley, Azad Kashmir with mountain views, dining, and premium amenities.',
  keywords: ['Walnut Creek Resort', 'Leepa Valley hotels', 'Azad Kashmir resort', 'mountain retreat Pakistan', 'luxury hotel AJK', 'Lipa Valley accommodation'],
  authors: [{ name: 'Walnut Creek Resort' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.walnutcreek.pk',
    siteName: 'Walnut Creek Resort',
    title: 'Walnut Creek Resort & Hotel | Luxury Mountain Retreat',
    description: 'Nature\'s Harmony in Every Creek and Peak - Luxury mountain resort in Leepa Valley, Azad Kashmir',
    images: [
      {
        url: 'https://www.walnutcreek.pk/images/hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Walnut Creek Resort Mountain View',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Walnut Creek Resort & Hotel',
    description: 'Luxury mountain resort in Leepa Valley, Azad Kashmir',
    images: ['https://www.walnutcreek.pk/images/twitter-card.jpg'],
  },
  verification: {
    google: '', // Add when you have Google Search Console
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#194141" />
      </head>
      <body className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}