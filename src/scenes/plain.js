// The same sky without the graphics chip: no moving clouds or waves, but never an empty page.
// light.js uses it when WebGL is switched off, or when the browser takes it away.
import { clamp, mix, seen, small, sun } from './kit'
import { sky } from './sky'

const TAU = Math.PI * 2
const SEA = 0.68 // where the water starts, from the top

export default function plain(after) {
  const cv = document.createElement('canvas')
  const c = cv.getContext('2d')
  cv.className = 'light'
  cv.setAttribute('aria-hidden', 'true')
  after.after(cv)
  let last = ''

  const fade = (y0, y1, ...stops) => {
    const g = c.createLinearGradient(0, y0, 0, y1)
    stops.forEach(([at, colour]) => g.addColorStop(at, colour))
    return g
  }
  const disc = (x, y, r) => {
    c.beginPath()
    c.arc(x, y, r, 0, TAU)
  }

  function outside(W, H) {
    const [low, mid, high, , disk, near, far] = sky.colours.map((v) => `rgb(${v})`)
    const sea = H * SEA
    const x = W * sky.x
    const y = sea - sun.rise * H
    c.fillStyle = fade(0, sea, [0, high], [0.55, mid], [1, low])
    c.fillRect(0, 0, W, sea)
    c.save()
    c.beginPath()
    c.rect(0, 0, W, sea)
    c.clip()
    const glow = c.createRadialGradient(x, y, 0, x, y, H * 0.6)
    glow.addColorStop(0, 'rgba(255,240,205,.8)')
    glow.addColorStop(1, 'rgba(255,240,205,0)')
    c.fillStyle = glow
    c.fillRect(0, 0, W, sea)
    c.fillStyle = disk
    disc(x, y, H * (small() ? 0.12 : 0.17) * sky.size)
    c.fill()
    if (sky.moon) {
      const r = H * 0.04
      const mx = W / 2 + 0.36 * W
      const my = H * (0.5 - sky.moon)
      c.fillStyle = '#fff6ee'
      // The edge of one circle with a second one cut out of it.
      c.translate(mx, my)
      c.rotate(0.4)
      c.beginPath()
      c.arc(0, 0, r, -1.911, 1.911)
      c.arc(-0.45 * r, 0, 0.95 * r, 1.447, -1.447, true)
      c.fill()
    }
    c.restore()
    c.fillStyle = fade(sea, H, [0, near], [1, far])
    c.fillRect(0, sea, W, H - sea)
    // A few lines of light on the water under the sun, leaving room for the sentence.
    c.fillStyle = 'rgba(255,244,222,.4)'
    for (const i of [0, 3.2, 4.2, 5.2, 6.2]) {
      c.beginPath()
      c.ellipse(x + Math.cos(i * 3) * H * 0.05, sea + H * (0.02 + i * 0.045), H * (0.3 - i * 0.02), H * 0.004, 0, 0, TAU)
      c.fill()
    }
  }

  function inside(W, H) {
    const day = seen.words ? 0.75 : 0.35
    const tone = (a, b) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], clamp(day)))).join()})`
    c.fillStyle = fade(0, H, [0, tone([250, 226, 200], [255, 243, 224])], [1, tone([236, 209, 187], [240, 222, 203])])
    c.fillRect(0, 0, W, H)
  }

  // Only paints when something has changed.
  const draw = () => {
    const W = innerWidth
    const H = innerHeight
    const now = [W, H, !!seen.top, !!seen.words, sun.rise.toFixed(4)].join()
    if (now === last) return
    last = now
    const k = Math.min(1.5, devicePixelRatio)
    if (cv.width !== Math.round(W * k) || cv.height !== Math.round(H * k)) {
      cv.width = Math.round(W * k)
      cv.height = Math.round(H * k)
    }
    c.setTransform(k, 0, 0, k, 0, 0)
    seen.top ? outside(W, H) : inside(W, H)
  }
  return { draw, remove: () => cv.remove() }
}
