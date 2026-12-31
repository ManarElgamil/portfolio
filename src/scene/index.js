import Lenis from 'lenis'
import { createLight } from './light'
import { createLine } from './line'
import { createTulips } from './tulips'
import { calm, smoothstep } from './util'

// Everything that moves behind the words. React renders the pages; this only draws.
export function createScene({ canvas, holder }) {
  const light = createLight(canvas)
  const line = createLine(holder)
  const lenis = calm() ? null : new Lenis({ lerp: 0.085 })
  const pointer = { mx: 0.5, my: 0.4, sx: 0.5, sy: 0.4 }
  let tulips = null
  let home = true
  let since = 0
  let last = 0
  let start = 0
  let raf = 0
  let width = 0
  let height = 0

  const reveal = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
    { threshold: 0.18 },
  )
  const measure = () => {
    width = document.body.clientWidth
    height = document.body.scrollHeight
  }
  const resized = new ResizeObserver(() => {
    if (document.body.clientWidth === width && Math.abs(document.body.scrollHeight - height) <= 2) return
    measure()
    line.build()
  })
  const onPointer = (e) => {
    pointer.mx = e.clientX / innerWidth
    pointer.my = e.clientY / innerHeight
  }
  const onTurn = () => tulips?.gust()

  function show(path) {
    home = path === '/'
    since = performance.now()
    tulips?.destroy()
    const vase = document.getElementById('vase')
    tulips = vase && createTulips(vase)
    reveal.disconnect()
    document.querySelectorAll('.t').forEach((el) => reveal.observe(el))
    measure()
    line.build()
    line.restart()
    // Let the router place the scroll first, then make sure nothing keeps gliding.
    requestAnimationFrame(() => {
      lenis?.resize()
      lenis?.scrollTo(scrollY, { immediate: true, force: true })
    })
  }

  function frame(now) {
    start ||= now
    const dt = Math.min(0.05, (now - last) / 1000)
    const t = (now - start) / 1000
    last = now
    lenis?.raf(now)
    pointer.sx += (pointer.mx - pointer.sx) * (1 - Math.exp(-dt * 2))
    pointer.sy += (pointer.my - pointer.sy) * (1 - Math.exp(-dt * 2))
    light.paint(t, dt, pointer, home)
    // On arrival the line draws the horizon at the pace of the rising sun.
    const rising = home && scrollY < 8 && now - since < 4000
    line.draw(dt, rising ? line.firstLength() * smoothstep(0, 3.6, (now - since) / 1000) : Infinity)
    if (!calm()) tulips?.breeze(t, dt, pointer)
    raf = requestAnimationFrame(frame)
  }

  resized.observe(document.body)
  addEventListener('resize', light.size)
  addEventListener('pointermove', onPointer)
  addEventListener('turn-page', onTurn)
  light.size()
  raf = requestAnimationFrame(frame)

  return {
    show,
    destroy() {
      cancelAnimationFrame(raf)
      reveal.disconnect()
      resized.disconnect()
      removeEventListener('resize', light.size)
      removeEventListener('pointermove', onPointer)
      removeEventListener('turn-page', onTurn)
      tulips?.destroy()
      lenis?.destroy()
      holder.innerHTML = ''
    },
  }
}
