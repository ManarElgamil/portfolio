// One line per page, never lifted: it leaves the nav link, becomes each drawing
// in turn ([data-m] elements) and follows the reader as they scroll.
import { ART, GEN, STANDING } from './drawings'
import { NS, calm, clamp, small } from './util'

const numbers = (d) => d.match(/-?\d+(\.\d+)?/g).map(Number)
const bend = (x, y, X, Y) => `C${x} ${y + (Y - y) * 0.62} ${X} ${y + (Y - y) * 0.38} ${X} ${Y}`
const at = (el) => {
  const r = el.getBoundingClientRect()
  return { x: r.left, y: r.top + scrollY, w: r.width, h: r.height, bottom: r.bottom + scrollY }
}

export function createLine(holder) {
  let segments = []
  let total = 0
  let drawn = 0
  let head = -1
  let depth = [] // [furthest y reached, length so far], used to match the pen to the scroll
  let deepest = 0
  let pen

  function add(d) {
    const svg = document.createElementNS(NS, 'svg')
    const path = document.createElementNS(NS, 'path')
    svg.setAttribute('width', '1')
    svg.setAttribute('height', '1')
    path.setAttribute('d', d)
    svg.append(path)
    holder.append(svg)
    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length} ${length + 9}`
    path.style.strokeDashoffset = length
    const steps = Math.max(2, Math.ceil(length / 14))
    for (let i = 0; i <= steps; i++) {
      deepest = Math.max(deepest, path.getPointAtLength((length * i) / steps).y)
      depth.push([deepest, total + (length * i) / steps])
    }
    segments.push({ svg, path, start: total, length, shown: -1 })
    total += length
  }

  // The drawing itself, placed inside its box.
  function trace(name, box) {
    let i = 0
    if (ART[name]) {
      const [w, h, d] = ART[name]
      const mirrored = name === 'house' && small()
      return d.replace(
        /-?\d+(\.\d+)?/g,
        (n) => (i++ % 2 ? box.y + (n * box.h) / h : box.x + ((mirrored ? w - n : +n) * box.w) / w).toFixed(1) + ' ',
      )
    }
    return GEN[name](box.w, box.h).replace(
      /-?\d+(\.\d+)?(e-?\d+)?/g,
      (n) => ((i++ % 2 ? box.y : box.x) + +n).toFixed(1) + ' ',
    )
  }

  // From the end of one drawing to the start of the next, keeping clear of the text.
  function connect(name, el, [a, b], [c, e], width) {
    const gap = e - b
    const standing = name === 'house' || STANDING.includes(name)
    if (small()) {
      const margin = width - 14
      const u = Math.min(32, gap * 0.35)
      const y = Math.max(b + u, e - u * 1.5)
      const into = standing ? `C${margin} ${e - 6} ${margin - 8} ${e} ${c} ${e}` : bend(margin, y, c, e)
      return add(`M${a} ${b}` + bend(a, b, margin, b + u) + `L${margin} ${y}` + into)
    }
    if (name === 'stem') {
      const y = at(document.getElementById('grace')).bottom - 70
      return add(`M${a} ${b}L${a} ${y}` + bend(a, y, c, e))
    }
    if (standing) {
      const gutter = (name === 'house' ? -1 : 1) * innerWidth * 0.035
      const x = c + gutter
      const top = at(el.closest('section')).y
      const y = Math.max(b, Math.min(top + 110, e - 90))
      const from = clamp(top - 30, b, y)
      return add(
        `M${a} ${b}L${a} ${from}` +
          bend(a, from, x, y) +
          `L${x} ${e - 60}C${x} ${e - 12} ${c + gutter * 0.6} ${e} ${c} ${e}`,
      )
    }
    if (name === 'tangle') {
      return add(
        `M${a} ${b}C${a} ${b + gap * 0.75} ${c - 150} ${e - gap * 0.5} ${c - 70} ${e - 24}C${c - 50} ${e} ${c - 26} ${e + 3} ${c} ${e}`,
      )
    }
    add(`M${a} ${b}` + bend(a, b, c, e))
  }

  // Out of the nav link, along the top, and down above the first drawing.
  function leave([a, b], name, c) {
    const gutter = innerWidth * 0.035
    const x = name === 'tangle' ? a : c + (name === 'house' ? -gutter : STANDING.includes(name) ? gutter : 0)
    if (Math.abs(x - a) <= 70) return [a, b]
    const v = Math.sign(x - a)
    add(
      `M${a} ${b}C${a} ${b + 18} ${a + v * 8} ${b + 26} ${a + v * 28} ${b + 26}L${x - v * 34} ${b + 26}C${x - v * 10} ${b + 26} ${x} ${b + 36} ${x} ${b + 60}`,
    )
    return [x, b + 60]
  }

  function build() {
    const width = document.body.clientWidth
    holder.innerHTML = ''
    segments = []
    depth = []
    total = deepest = 0
    head = -1

    const link = document.querySelector('nav [aria-current]')
    let last = null
    if (link) {
      const r = link.getBoundingClientRect()
      last = [r.left + r.width / 2, 58]
    }
    document.querySelectorAll('main [data-m]').forEach((el, i) => {
      const name = el.dataset.m
      const d = trace(name, at(el))
      const points = numbers(d)
      if (last) {
        if (!i && !small()) last = leave(last, name, points[0])
        connect(name, el, last, points.slice(0, 2), width)
      }
      add(d)
      last = points.slice(-2)
    })

    // Run on to the end of the page. On a phone the contact line ends at the lighthouse.
    const main = document.querySelector('main')
    const end = at(main).bottom
    if (last && end - last[1] > 20 && !(small() && main.id === 'contact')) {
      const [a, b] = last
      const margin = width - 14
      add(
        small() && margin - a > 4
          ? `M${a} ${b}C${a} ${b + 21} ${margin} ${b + 13} ${margin} ${b + 34}L${margin} ${end}`
          : `M${a} ${b}L${a} ${end}`,
      )
    }
    pen = document.createElement('div')
    pen.id = 'pen'
    holder.append(pen)
  }

  function draw(dt, limit) {
    if (!segments.length) return
    const bottom = scrollY + innerHeight > document.body.scrollHeight - 8
    const y = scrollY + innerHeight * (bottom ? 1.2 : 0.8)
    let lo = 0
    let hi = depth.length - 1
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1
      if (depth[mid][0] <= y) lo = mid
      else hi = mid - 1
    }
    drawn = calm() ? total : drawn + (Math.min(limit, depth[lo][1]) - drawn) * (1 - Math.exp(-dt * 2.3))
    if (Math.abs(drawn - head) < 0.05) return
    head = drawn
    let current = segments[0]
    for (const s of segments) {
      const shown = clamp(drawn - s.start, 0, s.length)
      if (drawn >= s.start) current = s
      if (shown === s.shown) continue
      s.shown = shown
      s.path.style.strokeDashoffset = s.length - shown
      s.svg.style.visibility = shown ? 'visible' : 'hidden'
    }
    const p = current.path.getPointAtLength(drawn - current.start)
    pen.style.transform = `translate(${p.x}px, ${p.y}px)`
    pen.style.opacity = calm() ? 0 : 1
  }

  return {
    build,
    draw,
    restart: () => {
      drawn = 0
    },
    firstLength: () => segments[0]?.length ?? 0,
  }
}
