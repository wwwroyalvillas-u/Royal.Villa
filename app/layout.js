import './fonts.css'
import './globals.css'
import './mobile.css'
import './hero.css'
import './luxe.css'
import './images.css'
import './logo.css'
import './location.css'
import './projects.css'
import { SITE, NAME, HERO } from '../lib/data'

const title = 'Luxury Villas in Ghaziabad from ₹2.61 Cr | Royal Villas'
const description = 'Customisable luxury villas of 770 to 5,682 Sq. Yd. on the Delhi–Meerut Expressway, Ghaziabad, with golf course and club house. Book a private visit.'

export const metadata = {
  metadataBase: new URL(SITE), title, description, alternates: { canonical: '/' },
  keywords: ['luxury villas in Ghaziabad', 'villas on Delhi Meerut Expressway', 'golf course villas Delhi NCR', 'independent villa Ghaziabad', 'customisable villas NCR', 'villas near Noida Sector 62'],
  openGraph: { title, description, url: '/', siteName: NAME, images: [HERO], locale: 'en_IN', type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: [HERO] },
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
}

export default function Layout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Manrope:wght@200..800&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}