// Each scene stops the scroll for a moment once it fills the screen, so a fast scroll cannot fly past it.
// Going back up, the menu, the keyboard's Home and End keys, and reduced motion are never held.
import { $$, scroll, ScrollTrigger } from './kit'

const ARRIVED = 600 // milliseconds a scene holds when it fills the screen
const DONE = 400 // and when its story has finished playing

let stops = []
let until = 0
let y = 0
let free = false // true while the menu or a key is taking the page somewhere

function measure() {
  const pins = ScrollTrigger.getAll().filter((s) => s.pin)
  stops = []
  $$('main > section, main > .pin-spacer > section').forEach((el) => {
    const st = pins.find((s) => s.pin === el)
    if (!st) return stops.push({ y: el.getBoundingClientRect().top + scrollY, ms: ARRIVED })
    stops.push({ y: st.start, ms: ARRIVED })
    // The book has three spreads, and each one gets its moment.
    if (el.id === 'help') [1.5, 2.5].forEach((n) => stops.push({ y: st.start + ((st.end - st.start) * n) / 3, ms: ARRIVED }))
    else stops.push({ y: st.end, ms: DONE })
  })
  stops = stops.map((s) => ({ ...s, y: Math.round(s.y) })).filter((s) => s.y > 2)
}
const next = (y) => stops.find((s) => s.y > y + 2)

// Scrolls somewhere without stopping at the scenes on the way.
export function go(y, options = {}) {
  free = true
  scroll.lenis.scrollTo(y, { ...options, onComplete: () => (free = false) })
  if (options.immediate) y = scroll.lenis.animatedScroll
}

// Runs on every wheel turn, swipe and key, before the smooth scroller sees it.
let last = 0
export function onInput(d) {
  const { event } = d
  if (event.type === 'keydown') {
    free = event.key === 'Home' || event.key === 'End'
    return true
  }
  if (event.ctrlKey || !d.deltaY || event.target.closest?.('[data-lenis-prevent],[data-lenis-prevent-touch]')) return true
  free = false
  if (d.deltaY < 0) return true
  const now = performance.now()
  // The tail of a trackpad swipe keeps sending small turns, so it does not count as a new one.
  const tail = event.type === 'wheel' && d.deltaY < 40 && now - last < 100 && now < until + 500
  last = now
  if (now < until || tail) {
    if (event.cancelable) event.preventDefault()
    return false
  }
  const { animatedScroll, targetScroll } = scroll.lenis
  const stop = next(animatedScroll)
  const furthest = Math.min(stop ? stop.y : Infinity, animatedScroll + innerHeight * 0.5)
  d.deltaY = Math.max(0, Math.min(d.deltaY, furthest - targetScroll))
  return true
}

export function hold() {
  ScrollTrigger.addEventListener('refresh', measure)
  measure()
  y = scroll.lenis.animatedScroll
  let moving = false
  // Runs on every frame, after the page has moved.
  return () => {
    const { lenis } = scroll
    const before = y
    y = lenis.animatedScroll
    // Only a scroll is held. Resizing, or tabbing to a link, also moves the page.
    const moved = moving || lenis.isScrolling === 'smooth'
    moving = lenis.isScrolling === 'smooth'
    if (free || !moved || y <= before) return
    const stop = next(before)
    if (!stop) return
    if (y >= stop.y - 2) {
      until = performance.now() + stop.ms
      lenis.scrollTo(stop.y, { immediate: true, force: true })
      y = stop.y
    } else if (lenis.targetScroll > stop.y) lenis.scrollTo(stop.y, { lerp: 0.1, programmatic: false })
  }
}
