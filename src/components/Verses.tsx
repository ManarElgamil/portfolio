'use client'

import { useState } from 'react'
import { verses } from '@/data/content'

export default function Verses() {
  const [open, setOpen] = useState(0)
  const turn = () => {
    setOpen((open + 1) % verses.length)
    dispatchEvent(new Event('turn-page')) // the tulips move as the page turns
  }

  return (
    <>
      <div className="leaves" aria-live="polite">
        {verses.map(({ when, arabic, english, source }, i) => (
          <div key={source} className={i === open ? 'leaf on' : 'leaf'}>
            <p className="when">{when}</p>
            <p className="ayah" lang="ar" dir="rtl">
              {arabic}
            </p>
            <h2>{english}</h2>
            <p>{source}</p>
          </div>
        ))}
      </div>
      <button className="go" onClick={turn}>
        Turn the page
      </button>
    </>
  )
}
