'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { createScene } from '@/scene'

// The light and the line stay in place while the pages change in front of them.
export default function Scene() {
  const path = usePathname()
  const canvas = useRef<HTMLCanvasElement>(null)
  const holder = useRef<HTMLDivElement>(null)
  const scene = useRef<ReturnType<typeof createScene> | null>(null)

  useEffect(() => {
    scene.current = createScene({ canvas: canvas.current, holder: holder.current })
    return () => {
      scene.current?.destroy()
      scene.current = null
    }
  }, [])

  useEffect(() => scene.current?.show(path), [path])

  return (
    <>
      <canvas id="light" ref={canvas} aria-hidden="true" />
      <div id="line" ref={holder} aria-hidden="true" />
    </>
  )
}
