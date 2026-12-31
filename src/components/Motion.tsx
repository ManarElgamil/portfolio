'use client'

import { useEffect } from 'react'

let started = false

// Starts the scenes once the lettering has loaded, so words are cut in the right places.
// A font that gets stuck must not hold the whole page back, so it only waits so long.
export default function Motion() {
  useEffect(() => {
    if (started) return
    started = true
    const lettering = Promise.race([document.fonts.ready, new Promise((done) => setTimeout(done, 2500))])
    Promise.all([import('@/scenes'), lettering])
      .then(([scenes]) => scenes.default())
      .finally(() => document.documentElement.classList.remove('wait'))
  }, [])
  return <canvas id="light" aria-hidden="true" />
}
