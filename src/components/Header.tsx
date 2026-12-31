'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const pages = ['Work', 'Story', 'About', 'Contact']

export default function Header() {
  const path = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 80)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={scrolled ? 'bg' : undefined}>
      <Link className="m" href="/" lang="ar" aria-label="Manar, back to the sunrise">
        منار
      </Link>
      <nav>
        {pages.map((name) => {
          const href = `/${name.toLowerCase()}`
          return (
            <Link key={name} href={href} aria-current={path === href ? 'page' : undefined}>
              {name}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}
