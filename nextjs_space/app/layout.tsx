import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import Script from 'next/script'
import { GoogleAnalytics } from '@next/third-parties/google'

const inter = Inter({ subsets: ['latin'] })

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'https://vamanamotors.com'),
  title: 'Vamana Motors - TATA Authorized Car Service Centre Tiruvannamalai',
  description: 'Vamana Motors - Tata Motors Authorized Car Service Centre in Tiruvannamalai with 20+ years experience. Multi-brand car service, body shop, AC repair, wheel alignment. Best car service in Tiruvannamalai, Polur, Chengam, Gingee.',
  keywords: 'Tata service center Tiruvannamalai, car service Tiruvannamalai, multi-brand car service, Tata authorized car service center near me, car service centre near me, auto repair shop near me, car repair Tiruvannamalai, body shop Tiruvannamalai, car AC service Tiruvannamalai, wheel alignment Tiruvannamalai, car service Polur, car service Chengam',
  openGraph: {
    title: 'Vamana Motors - Tata Authorized Service Centre Tiruvannamalai',
    description: '20+ years of trusted car service. Tata authorized + multi-brand service. Call +91 94433 52995',
    images: ['/og-image.jpg'],
    type: 'website',
    siteName: 'Vamana Motors',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-64x64.png', sizes: '64x64', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-256x256.png', sizes: '256x256', type: 'image/png' },
      { url: '/favicon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script src="https://apps.abacus.ai/chatllm/appllm-lib.js" strategy="afterInteractive" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': ['AutomotiveBusiness', 'LocalBusiness'],
              name: 'Vamana Motors',
              description: 'Tata Motors Authorized Car Service Centre and Multi-Brand Car Service',
              image: 'https://vamanamotors.com/vamana-logo-w512.png',
              logo: 'https://vamanamotors.com/vamana-logo-w512.png',
              '@id': 'https://vamanamotors.com',
              url: 'https://vamanamotors.com',
              telephone: '+919443352995',
              priceRange: '$$',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Chettikula Medu St, Vengikkal',
                addressLocality: 'Tiruvannamalai',
                addressRegion: 'Tamil Nadu',
                postalCode: '606601',
                addressCountry: 'IN',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 12.2303,
                longitude: 79.0747,
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                  opens: '09:00',
                  closes: '19:00',
                },
              ],
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.2',
                reviewCount: '72',
              },
              areaServed: [
                { '@type': 'City', name: 'Tiruvannamalai' },
                { '@type': 'City', name: 'Polur' },
                { '@type': 'City', name: 'Chengam' },
                { '@type': 'City', name: 'Gingee' },
                { '@type': 'City', name: 'Thirukoilur' },
              ],
              paymentAccepted: 'Cash, Credit Card, Debit Card, UPI',
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Car Service Offerings',
                itemListElement: [
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Tata Motors Authorized Car Service',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Multi-Brand Car Service',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Body Shop Denting & Painting',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'AC Service & Repair',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Wheel Alignment & Balancing',
                    },
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
        <GoogleAnalytics gaId="G-1L1Y1P243X" />
      </body>
    </html>
  )
}
