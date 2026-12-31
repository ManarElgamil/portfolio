import type { Metadata } from 'next'
import { Albert_Sans, Amiri, Amiri_Quran, Aref_Ruqaa, Cormorant } from 'next/font/google'
import Header from '@/components/Header'
import Scene from '@/components/Scene'
import '@/styles/globals.css'

const serif = Cormorant({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--serif' })
const sans = Albert_Sans({ subsets: ['latin'], variable: '--sans' })
const quran = Amiri_Quran({ subsets: ['arabic'], weight: '400', variable: '--quran', preload: false })
const arabic = Amiri({ subsets: ['arabic'], weight: '400', variable: '--arabic', preload: false })
const ruqaa = Aref_Ruqaa({ subsets: ['arabic'], weight: '400', variable: '--ruqaa' })

const description =
  "I'm a software and cloud developer in Halifax. I help businesses fix the everyday problems that slow their people down."

export const metadata: Metadata = {
  metadataBase: new URL('https://manar.elgamil.dev'),
  title: { default: 'Manar Elgamil', template: '%s, Manar Elgamil' },
  description,
  icons: { icon: '/images/logo.png', shortcut: '/images/logo.png', apple: '/images/logo.png' },
  openGraph: {
    title: "Good morning, I'm Manar",
    description,
    type: 'website',
    images: [{ url: '/images/sunrise.png', width: 1200, height: 630, alt: 'A line drawn as a sunrise over water' }],
  },
  twitter: { card: 'summary_large_image' },
}

// Text waits to fade in only while the script is alive to reveal it.
const reveal = `document.documentElement.classList.add('js');setTimeout(function(){document.querySelector('.t.in')||document.documentElement.classList.remove('js')},5000)`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={[serif, sans, quran, arabic, ruqaa].map((f) => f.variable).join(' ')}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: reveal }} />
        <Scene />
        <Header />
        {children}
      </body>
    </html>
  )
}
