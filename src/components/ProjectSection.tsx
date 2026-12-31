'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import type { Project } from '@/data/content'

export default function ProjectSection({
  project: { id, drawing, flip, who, title, tabs, link },
}: {
  project: Project
}) {
  const [open, setOpen] = useState(0)
  const list = useRef<HTMLDivElement>(null)

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    const next = (open + step + tabs.length) % tabs.length
    setOpen(next)
    ;(list.current?.children[next] as HTMLElement).focus()
  }

  return (
    <section id={id} className={flip ? 'flip w' : 'w'}>
      <div className="t">
        <p className="who">{who}</p>
        <h2>{title}</h2>
        <div className="tabs" role="tablist" aria-label={title} ref={list} onKeyDown={onKeyDown}>
          {tabs.map(({ label }, i) => (
            <button
              key={label}
              id={`${id}-tab-${i}`}
              role="tab"
              aria-selected={i === open}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={i === open ? 0 : -1}
              onClick={() => setOpen(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="pane">
          {tabs.map(({ label, text }, i) => (
            <p
              key={label}
              id={`${id}-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${i}`}
              hidden={i !== open}
            >
              {text}
            </p>
          ))}
        </div>
        {link && (
          <a className="go" href={link.href} target="_blank" rel="noopener">
            {link.label}
          </a>
        )}
      </div>
      <div className="m1" data-m={drawing} />
    </section>
  )
}
