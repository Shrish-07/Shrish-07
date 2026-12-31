import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { profile } from '@/data/profile'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { pageMetadata, siteName, siteUrl } from './metadata'
import './globals.css'

const newsreader = localFont({
  src: './fonts/newsreader.woff2',
  weight: '200 800',
  variable: '--font-serif',
  display: 'swap',
})

const inter = localFont({
  src: './fonts/inter.woff2',
  weight: '100 900',
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  ...pageMetadata(siteName, profile.intro, '/'),
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s · ${siteName}` },
  icons: { icon: '/favicon.svg' },
}

export const viewport: Viewport = {
  themeColor: '#f8f6ef',
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: siteUrl,
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Rutgers University',
  },
  knowsAbout: [
    'Computer Science',
    'Mathematics',
    'Software engineering',
    'Machine learning',
    'Statistical inference',
    'Multi-agent systems',
  ],
  sameAs: profile.socials
    .filter(({ id }) => id === 'github' || id === 'linkedin')
    .map(({ url }) => url),
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
        />
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
