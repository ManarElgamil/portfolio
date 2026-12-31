// Starts every scene in page order, then runs the few things that move all the time.
import Lenis from 'lenis'
import { $, calm, gsap, pointer, scroll, ScrollTrigger, seen, watch } from './kit'
import ayah from './ayah'
import book from './book'
import cloth from './cloth'
import linen from './curtain'
import desk from './desk'
import ending from './ending'
import garden from './garden'
import { go, hold, onInput, remember } from './hold'
import letter from './letter'
import light from './light'
import mail from './mail'
import numbers from './numbers'
import sea from './sea'
import story from './story'
import sunrise from './sunrise'
import vase from './vase'

// Where a scene starts. A pinned scene knows its own place, the rest are measured.
function top(id) {
  const st = ScrollTrigger.getAll().find((s) => s.pin === $(id))
  return st ? st.start + 2 : $(id).getBoundingClientRect().top + scrollY
}

export default function start() {
  watch(['top', 'ayah', 'words', 'suqya', 'arca', 'before'])
  const paintLight = light()
  const { breeze, nudge } = vase()
  sunrise()
  book()
  story()
  ayah()
  sea()
  const grow = garden()
  mail()
  cloth()
  numbers()
  const curtain = linen(nudge)
  desk()
  ending()
  letter()
  ScrollTrigger.sort()
  ScrollTrigger.refresh()
  if (document.fonts.status !== 'loaded') document.fonts.ready.then(() => ScrollTrigger.refresh())

  const lenis = calm ? null : new Lenis({ lerp: 0.1, syncTouch: true, smoothKeyboard: true, virtualScroll: onInput })
  scroll.lenis = lenis
  lenis?.on('scroll', ScrollTrigger.update)
  const settle = lenis && hold()

  addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    e.preventDefault()
    const y = top(a.getAttribute('href'))
    lenis ? go(y, { duration: 1.6 }) : scrollTo(0, y)
  })
  // Old addresses such as /work arrive here as /#arca
  const place = remember()
  if (place !== null) lenis ? go(place, { immediate: true }) : scrollTo(0, place)
  else if (/^#[a-z]+$/.test(location.hash) && $(location.hash)) {
    const y = top(location.hash)
    lenis ? go(y, { immediate: true }) : scrollTo(0, y)
  }

  // The menu steps aside while reading down and returns on the way up.
  let last = scrollY
  addEventListener(
    'scroll',
    () => {
      if (Math.abs(scrollY - last) < 9) return
      $('header').classList.toggle('up', scrollY > last && scrollY > 200)
      last = scrollY
    },
    { passive: true }
  )
  addEventListener('pointermove', (e) => {
    pointer.x = e.clientX / innerWidth
    pointer.y = e.clientY / innerHeight
  })

  gsap.ticker.lagSmoothing(500, 33)
  gsap.ticker.add((t, ms) => {
    const dt = Math.min(0.05, ms / 1000)
    lenis?.raf(t * 1000)
    settle?.()
    const ease = 1 - Math.exp(-dt * 2)
    pointer.sx += (pointer.x - pointer.sx) * ease
    pointer.sy += (pointer.y - pointer.sy) * ease
    paintLight(t)
    if (calm) return
    if (seen.words) {
      breeze(t, dt)
      curtain(t)
    }
    if (seen.suqya) grow(dt)
  })
}
