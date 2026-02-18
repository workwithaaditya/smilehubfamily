import type { Metadata } from 'next'
import { Poppins, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import LoadingScreen from '@/components/shared/LoadingScreen'
import CustomCursor from '@/components/shared/CustomCursor'
import SmoothScroll from '@/components/shared/SmoothScroll'
import WhatsAppFloat from '@/components/shared/WhatsAppFloat'

const poppins = Poppins({ 
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
})

const inter = Inter({ 
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Smile Hub Family | Premium Dental Care',
  description: 'Experience premium dental care with Dr. Priya at Smile Hub Family. Offering general dentistry, orthodontics, smile makeovers, and more.',
  keywords: 'dental clinic, dentist, orthodontist, braces, smile makeover, teeth cleaning, root canal, kids dentistry',
  openGraph: {
    title: 'Smile Hub Family | Premium Dental Care',
    description: 'Experience premium dental care with Dr. Priya at Smile Hub Family.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Dentist',
              name: 'Smile Hub Family',
              description: 'Premium dental care clinic',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '[ADDRESS PLACEHOLDER]',
                addressLocality: '[CITY]',
                addressRegion: '[STATE]',
                postalCode: '[PINCODE]',
                addressCountry: 'IN',
              },
              telephone: '[PHONE NUMBER]',
              email: '[EMAIL PLACEHOLDER]',
              image: '[LOGO URL]',
              priceRange: '$$',
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                  opens: '09:00',
                  closes: '18:00',
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        <LoadingScreen />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </SmoothScroll>
      </body>
    </html>
  )
}
