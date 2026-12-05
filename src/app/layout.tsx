import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import WhatsAppWidget from '@/components/WhatsAppWidget'
import Analytics from '@/components/site/Analytics'
import { getGa4Id } from '@/lib/analytics-server'
import { CONTACT, IS_PRODUCTION, SITE_URL } from '@/lib/site'

const DESCRIPTION =
  'Ryters Spot is a Nigeria-based research and product development company. We help founders and small teams decide what to build, launch it and improve it with customer evidence.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Ryters Spot | Research and product development for founders',
    template: '%s | Ryters Spot',
  },
  description: DESCRIPTION,
  openGraph: {
    siteName: 'Ryters Spot',
    type: 'website',
    locale: 'en_GB',
    url: SITE_URL,
  },
  twitter: { card: 'summary_large_image' },
  // Only the production deployment may be indexed. Local and preview builds are noindex.
  robots: IS_PRODUCTION
    ? { index: true, follow: true, googleBot: { index: true, follow: true } }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
  icons: { icon: '/favicon.ico', shortcut: '/favicon.ico', apple: '/favicon.ico' },
  verification: { other: { 'msvalidate.01': '8D04BA47665965B6CF63E776C0AD32E6' } },
}

const organisationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Ryters Spot',
  legalName: 'Ryters Spot Limited',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  description: DESCRIPTION,
  address: { '@type': 'PostalAddress', addressLocality: 'Abuja', addressCountry: 'NG' },
  email: CONTACT.email,
  telephone: '+234-706-205-7116',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const ga4Id = await getGa4Id()

  return (
    <html lang="en-GB" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=Lato:ital,wght@0,300;0,400;0,700;0,900;1,400&display=swap" rel="stylesheet" />
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('ryters-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd) }} />
      </head>
      <body>
        {children}
        <WhatsAppWidget />
        {ga4Id && <Analytics id={ga4Id} />}
      </body>
    </html>
  )
}
