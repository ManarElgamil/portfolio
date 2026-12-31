import type { Metadata } from 'next'
import { Albert_Sans, Amiri, Amiri_Quran, Aref_Ruqaa, Cormorant } from 'next/font/google'
import '@/styles/globals.css'

const serif = Cormorant({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-serif' })
const sans = Albert_Sans({ subsets: ['latin'], variable: '--font-sans' })
const quran = Amiri_Quran({ subsets: ['arabic'], weight: '400', variable: '--font-quran', preload: false })
const arabic = Amiri({ subsets: ['arabic'], weight: '400', variable: '--font-arabic', preload: false })
const ruqaa = Aref_Ruqaa({ subsets: ['arabic'], weight: '400', variable: '--font-ruqaa' })

const description = "I'm a software and cloud developer in Halifax. I build software that gives people their time back."

export const metadata: Metadata = {
  metadataBase: new URL('https://manar.elgamil.dev'),
  title: { default: 'Manar Elgamil', template: '%s, Manar Elgamil' },
  description,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/images/icon.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/images/apple-icon.png',
  },
  openGraph: {
    title: "Good morning, I'm Manar",
    description,
    type: 'website',
    images: [
      {
        url: '/images/sunrise.png',
        width: 1200,
        height: 630,
        alt: "Good morning, I'm Manar, over a sunrise on the water",
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
}

// The first words wait for the script that lifts them, but never for long.
const wait = `if(!matchMedia('(prefers-reduced-motion:reduce)').matches){var c=document.documentElement.classList;c.add('wait');setTimeout(function(){c.remove('wait')},5000)}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={[serif, sans, quran, arabic, ruqaa].map((f) => f.variable).join(' ')}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: wait }} />
        {children}
      </body>
    </html>
  )
}
