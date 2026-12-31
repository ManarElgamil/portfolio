// Each scene stops the scroll for a moment once its picture is complete, so a fast scroll cannot fly past it.
// It works in both directions. The menu, the Home and End keys and reduced motion are never held.
import { $$, scroll, ScrollTrigger } from './kit'

const HOLD = 300 // milliseconds

let stops = []
let until = 0
let y = 0
let free = false // true while the menu or a key is taking the page somewhere
let heading = 0 // where that is

// A pinned scene says where its picture is complete with `rests`, from 0 to 1. The others rest at their top,
// and at their bottom too when they are taller than the screen.
function measure() {
  const pins = ScrollTrigger.getAll().filter((s) => s.pin)
  stops = $$('main > section, main > .pin-spacer > section')
    .flatMap((el) => {
      const st = pins.find((s) => s.pin === el)
      if (!st) {
        const top = el.getBoundingClientRect().top + scrollY
        const extra = el.offsetHeight - innerHeight
        return extra > 40 ? [top, top + extra] : top
      }
      return (st.vars.rests || [1]).map((r) => st.start + (st.end - st.start) * r)
    })
    .map(Math.round)
}
const next = (from, dir) => (dir > 0 ? stops.find((s) => s > from + 2) : (stops.findLast((s) => s < from - 2) ?? 0))

// Scrolls somewhere without stopping at the scenes on the way.
export function go(to, options = {}) {
  free = true
  heading = to
  scroll.lenis.scrollTo(to, { ...options, onComplete: () => (free = false) })
  if (options.immediate) y = scroll.lenis.animatedScroll
}

// Space and the page keys go to the next stop, or one screen when that is far away.
function onKey(event) {
  const { lenis } = scroll
  const dir = { PageDown: 1, PageUp: -1, ' ': event.shiftKey ? -1 : 1 }[event.key]
  if (!dir) {
    free = event.key === 'Home' || event.key === 'End'
    return true
  }
  event.preventDefault()
  if (event.repeat && lenis.isScrolling) return false // a key held down waits for the page to arrive
  const from = free ? heading : lenis.animatedScroll
  const stop = next(from, dir) ?? lenis.limit
  const near = Math.abs(stop - from) < innerHeight * 1.3
  go(near ? stop : from + dir * innerHeight * 0.9, { lerp: 0.1 })
  return false
}

// Runs on every wheel turn, swipe and key, before the smooth scroller sees it.
let last = 0
export function onInput(d) {
  const { event } = d
  if (event.type === 'keydown') return onKey(event)
  const touch = event.type.startsWith('touch')
  if (event.ctrlKey || !d.deltaY || (touch && event.target.closest?.('[data-lenis-prevent-touch]'))) return true
  // A long message scrolls inside its own box.
  const box = event.target.closest?.('textarea')
  if (box && box.scrollHeight > box.clientHeight + 1) return false
  free = false
  // Every turn is taken from the browser, even the ones that are dropped below. If one slips through,
  // the browser scrolls the page at the same time and the screen shakes.
  if (event.cancelable) event.preventDefault()
  const now = performance.now()
  // The tail of a trackpad swipe keeps sending small turns, so it does not count as a new one.
  const tail = event.type === 'wheel' && Math.abs(d.deltaY) < 40 && now - last < 100 && now < until + 200
  last = now
  if (now < until || tail) return false
  // Never aims past the next stop, nor further than half a screen ahead.
  const dir = Math.sign(d.deltaY)
  const { animatedScroll, targetScroll } = scroll.lenis
  const reach = Math.min(Math.abs((next(animatedScroll, dir) ?? Infinity) - animatedScroll), innerHeight * 0.5)
  const room = reach - (targetScroll - animatedScroll) * dir
  d.deltaY = dir * Math.max(0, Math.min(Math.abs(d.deltaY), room))
  return d.deltaY !== 0
}

// Returns what to run on every frame, after the page has moved.
export function hold() {
  ScrollTrigger.addEventListener('refresh', measure)
  measure()
  y = scroll.lenis.animatedScroll
  let moving = false
  let held = null // the stop whose hold has already begun
  return () => {
    const { lenis } = scroll
    const before = y
    y = lenis.animatedScroll
    // Only a scroll is held. Resizing, or tabbing to a link, also moves the page.
    const moved = moving || lenis.isScrolling === 'smooth'
    moving = lenis.isScrolling === 'smooth'
    const dir = Math.sign(y - before)
    if (free || !moved || !dir) return
    const stop = next(before, dir)
    if (stop === undefined) return
    // The last few pixels are slow and already look like a stop, so the hold begins there.
    if ((stop - y) * dir > 40) held = null
    else if (held !== stop) {
      held = stop
      until = performance.now() + HOLD
    }
    if ((stop - y) * dir <= 2) {
      held = null
      lenis.scrollTo(stop, { immediate: true, force: true })
      y = stop
    } else if ((lenis.targetScroll - stop) * dir > 0) lenis.scrollTo(stop, { lerp: 0.1, programmatic: false })
  }
}

// The scenes make the page longer after it loads, so the browser alone cannot find its place again on a reload.
export function remember() {
  history.scrollRestoration = 'manual'
  addEventListener('pagehide', () => sessionStorage.setItem('place', scrollY / document.documentElement.scrollHeight))
  const { type } = performance.getEntriesByType('navigation')[0] || {}
  const place = sessionStorage.getItem('place')
  return place && (type === 'reload' || type === 'back_forward')
    ? Math.round(place * document.documentElement.scrollHeight)
    : null
}
