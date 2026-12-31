'use client'

import { useEffect } from 'react'

let started = false

// Starts the scenes once the lettering has loaded, so words are cut in the right places.
export default function Motion() {
  useEffect(() => {
    if (started) return
    started = true
    Promise.all([import('@/scenes'), document.fonts.ready])
      .then(([scenes]) => scenes.default())
      .finally(() => document.documentElement.classList.remove('wait'))
  }, [])
  return <canvas id="light" aria-hidden="true" />
}
