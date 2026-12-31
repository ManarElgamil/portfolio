// What every scene shares: small helpers, the pointer, and the two drawings used more than once.
import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { sky } from './sky'

gsap.registerPlugin(ScrollTrigger, SplitText, Draggable, InertiaPlugin, MotionPathPlugin)
gsap.config({ nullTargetWarn: false })
export { Draggable, ScrollTrigger, SplitText, gsap }

export const NS = 'http://www.w3.org/2000/svg'
export const $ = (s) => document.querySelector(s)
export const $$ = (s) => [...document.querySelectorAll(s)]
export const mix = (a, b, t) => a + (b - a) * t
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const small = () => innerWidth <= 760

// True for visitors who ask for less motion. Every scene has a still version for them.
export const calm = matchMedia('(prefers-reduced-motion:reduce)').matches

// Which scenes are on screen, so the others can rest.
export const seen = {}
export const watch = (ids) =>
  ids.forEach((id) => new IntersectionObserver((e) => (seen[id] = e[0].isIntersecting)).observe($('#' + id)))

// x and y are where the pointer is, sx and sy follow it softly. All go from 0 to 1.
export const pointer = { x: 0.5, y: 0.4, sx: 0.5, sy: 0.4 }

// The sun in the first scene, and the smooth scroller once it has started.
export const sun = { rise: calm ? sky.still : sky.rise[0] }
export const scroll = { lenis: null }

// Holds a scene in place while its timeline plays with the scroll. `len` is in screens.
// `rests` are the moments in the timeline when the picture is complete, besides the end (see hold.js).
export const pin = (id, len, tl, rests = []) =>
  ScrollTrigger.create({
    trigger: id,
    start: 'top top',
    end: () => '+=' + innerHeight * len,
    pin: true,
    rests: [...rests.map((t) => t / tl.duration()), 1],
    scrub: 0.6,
    animation: tl,
    anticipatePin: 1,
  })

// One tulip head, in two colours.
export const PET = (c, g) =>
  `<g fill="${c}" stroke="#560b22" stroke-width="1.3" stroke-linejoin="round"><path d="M-6 0C-34 -34 -30 -84 -13 -112C-2 -100 2 -92 3 -84C8 -98 14 -106 22 -110C38 -78 32 -30 6 0Z" fill-opacity=".8"/><path d="M0 3C-42 2 -56 -34 -48 -70C-45 -86 -40 -96 -35 -104C-16 -84 -4 -48 0 3Z"/><path d="M0 3C42 2 56 -34 48 -70C45 -86 41 -95 36 -102C16 -84 4 -48 0 3Z"/><path fill="${g}" d="M0 5C-32 0 -37 -40 -25 -66C-18 -82 -8 -92 1 -99C10 -90 20 -80 26 -64C36 -38 31 1 0 5Z"/></g>`

export const cloud = (x, y, s, c = '#fff') =>
  `<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M-60 20A26 26 0 0 1 -44 -22A38 38 0 0 1 28 -30A28 28 0 0 1 60 20Z"/>`
