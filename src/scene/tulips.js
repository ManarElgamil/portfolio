// The bouquet on the story page. Each flower is painted once, then only moved,
// so the whole bouquet can sway without slowing the page down.
import { NS, calm, clamp, mix, small } from './util'
// Each head: x, y, scale. BASE is where the stems meet.
const HEADS = [
    [330, 150, 1.02],
    [232, 186, 0.95],
    [430, 180, 0.96],
    [150, 268, 0.98],
    [512, 262, 1],
    [286, 262, 1.04],
    [384, 270, 1.02],
    [214, 356, 0.96],
    [454, 356, 0.98],
    [336, 372, 1.08],
  ],
  BASE = [330, 720]
function bouquet() {
  const id = 't'
  let o = ''
  const leaf = (a, l, b) => {
    const x = BASE[0] + Math.sin(a) * l,
      y = BASE[1] - Math.cos(a) * l,
      nx = Math.cos(a) * b,
      ny = Math.sin(a) * b,
      mx = BASE[0] + Math.sin(a * 0.55) * l * 0.55,
      my = BASE[1] - Math.cos(a * 0.55) * l * 0.6
    return `<g class="st" data-k="${a}"><path d="M${BASE}C${mx - nx} ${my - ny} ${mx - nx * 0.6} ${my - ny} ${x} ${y}C${mx + nx * 1.3} ${my + ny} ${mx + nx} ${my + ny * 1.2} ${BASE}Z" fill="#6d8a5a" fill-opacity=".5" stroke="#3e5a37" stroke-width="1.2"/><path d="M${BASE}Q${mx} ${my} ${x} ${y}" fill="none" stroke="#3e5a37" stroke-opacity=".5"/></g>`
  }
  for (const [a, l, b] of [
    [-0.95, 300, 26],
    [0.98, 310, 26],
    [-0.55, 380, 24],
    [0.6, 370, 24],
  ])
    o += leaf(a, l, b)
  HEADS.forEach(([x, y, s], i) => {
    const a = Math.atan2(x - BASE[0], BASE[1] - y),
      deg = a * 57.3 * 0.8,
      c = ['#8d1539', '#a02348', '#7a1232'][i % 3]
    o += `<g class="st" data-k="${a * 1.2 + i * 0.03}" data-i="${i}"><path d="M${BASE}C${mix(BASE[0], x, 0.25)} ${BASE[1] - 150} ${x - Math.sin(a) * 70} ${y + 130} ${x} ${y}" fill="none" stroke="#5d7a48" stroke-width="5" stroke-opacity=".75"/><path d="M${BASE}C${mix(BASE[0], x, 0.25) + 3} ${BASE[1] - 150} ${x - Math.sin(a) * 70 + 3} ${y + 130} ${x + 2} ${y}" fill="none" stroke="#3e5a37" stroke-width="1.1"/>
 <g transform="translate(${x} ${y}) rotate(${deg}) scale(${s})" stroke="#560b22" stroke-width="1.3" stroke-linejoin="round"><g fill="${c}"><path fill-opacity=".62" d="M-6 0C-34 -34 -30 -84 -13 -112C-2 -100 2 -92 3 -84C8 -98 14 -106 22 -110C38 -78 32 -30 6 0Z"/><path fill-opacity=".74" d="M0 3C-42 2 -56 -34 -48 -70C-45 -86 -40 -96 -35 -104C-16 -84 -4 -48 0 3Z"/><path fill-opacity=".74" d="M0 3C42 2 56 -34 48 -70C45 -86 41 -95 36 -102C16 -84 4 -48 0 3Z"/><path fill="url(#${id}g)" fill-opacity=".9" d="M0 5C-32 0 -37 -40 -25 -66C-18 -82 -8 -92 1 -99C10 -90 20 -80 26 -64C36 -38 31 1 0 5Z"/></g><path fill="none" stroke-width=".8" stroke-opacity=".5" d="M0 -4C-3 -32 -2 -62 1 -86M-9 -6C-20 -30 -17 -52 -11 -66M9 -6C20 -30 18 -52 12 -64M-34 -20C-42 -44 -40 -66 -36 -82M34 -20C42 -44 40 -66 37 -82"/></g></g>`
  })
  return `<svg viewBox="0 0 660 730"><defs><linearGradient id="${id}g" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#6d0f2c"/><stop offset=".6" stop-color="#a3264c"/><stop offset="1" stop-color="#cf6279"/></linearGradient></defs>${o}</svg>`
}

export function createTulips(vase) {
  let grown = 0,
    gone = false
  const VW = 760,
    VH = 790,
    OX = 50,
    OY = 50,
    Q = Math.min(1.5, devicePixelRatio || 1) * (small() ? 0.8 : 1),
    layer = (c) => {
      const e = document.createElement('canvas')
      e.width = VW * Q
      e.height = VH * Q
      if (c) {
        e.className = c
        vase.append(e)
      }
      return e
    },
    shade = layer('sh'),
    front = layer('fl').getContext('2d')
  let stems = []
  ;(async () => {
    const d = document.createElement('div')
    d.innerHTML = bouquet()
    const defs = d.querySelector('defs').outerHTML
    const list = [...d.querySelectorAll('.st')].map(async (e) => {
      const im = new Image()
      im.src =
        'data:image/svg+xml;charset=utf-8,' +
        encodeURIComponent(
          `<svg xmlns="${NS}" width="${VW * Q}" height="${VH * Q}" viewBox="${-OX} ${-OY} ${VW} ${VH}">${defs}${e.outerHTML}</svg>`,
        )
      await im.decode()
      const b = layer()
      b.getContext('2d').drawImage(im, 0, 0)
      return { b, k: +e.dataset.k, v: 0, a: 0, g: calm() ? 1 : 0, w: (+e.dataset.i || 0) * 0.13 }
    })
    stems = await Promise.all(list)
    if (gone) return
    const s = shade.getContext('2d')
    s.filter = `blur(${12 * Q}px)`
    const flat = layer(),
      f = flat.getContext('2d')
    stems.forEach((x) => f.drawImage(x.b, 0, 0))
    f.globalCompositeOperation = 'source-in'
    f.fillStyle = '#4a2320'
    f.fillRect(0, 0, flat.width, flat.height)
    s.drawImage(flat, 0, 0)
    paint(0.5)
  })()
  function paint(sx) {
    const X = (BASE[0] + OX) * Q,
      Y = (BASE[1] + OY) * Q
    front.setTransform(1, 0, 0, 1, 0, 0)
    front.clearRect(0, 0, VW * Q, VH * Q)
    for (const s of stems) {
      front.setTransform(1, 0, 0, 1, X, Y)
      const g = 1 - Math.pow(1 - s.g, 3)
      if (!g) continue
      front.globalAlpha = Math.min(1, g * 2.5)
      front.rotate(((s.a + (1 - g) * s.k * -26) * Math.PI) / 180)
      front.scale(0.35 + 0.65 * g, g)
      front.drawImage(s.b, -X, -Y)
    }
    front.globalAlpha = 1
    const G = stems.length ? stems.reduce((q, s) => q + s.g, 0) / stems.length : 0
    shade.style.opacity = 0.24 * G * G
    shade.style.transform = `translate(${40 + (0.5 - sx) * 46}px,12px) skewX(${-13 + (sx - 0.5) * 9}deg)`
  }
  function breeze(t, dt, { mx, my, sx }) {
    const r = vase.getBoundingClientRect()
    if (r.bottom < 0 || r.top > innerHeight) return
    const px = mx * innerWidth - r.left - r.width / 2,
      near = my * innerHeight > r.top && my * innerHeight < r.bottom
    if (r.top < innerHeight * 0.62) grown += dt
    for (const s of stems) {
      s.g = clamp((grown - s.w) / 2.1)
      const d = px - s.k * r.width * 0.45,
        push = near ? -Math.sign(d) * Math.exp((-d * d) / 16000) * 5.5 : 0,
        goal = Math.sin(t * 0.7 + s.k * 4) * 1.1 + push
      s.v += ((goal - s.a) * 16 - s.v * 5) * dt
      s.a += s.v * dt
    }
    paint(sx)
  }
  const gust = () => stems.forEach((s) => (s.v += 9 * (1 + Math.sin(s.k * 9) * 0.4)))
  return {
    breeze,
    gust,
    destroy() {
      gone = true
      vase.querySelectorAll('canvas').forEach((c) => c.remove())
    },
  }
}
