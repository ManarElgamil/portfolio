// Tulips that droop until they are watered.
import { $, NS, PET, calm, clamp, gsap, small, ScrollTrigger } from './kit'

export default function garden() {
  const G = []
  const g = $('#garden'),
    mk = (n, a, p) => {
      const e = document.createElementNS(NS, n)
      for (const k in a) e.setAttribute(k, a[k])
      p.append(e)
      return e
    }
  let W, H
  function plant() {
    W = g.clientWidth
    H = g.clientHeight
    g.innerHTML = ''
    G.length = 0
    const n = small() ? 5 : 7,
      words = $('#suqya > p'),
      room = H * 0.86 - words.offsetTop - words.offsetHeight - 10,
      // a tulip with its head is 1.4 times its stem, and must stay under the words
      L = Math.min(H * 0.43, W * (small() ? 0.7 : 0.32), room / 1.4)
    for (let i = 0; i < n; i++) {
      const t = mk('g', { class: 't' }, g),
        x = (W * (i + 0.5)) / n,
        s = L * (1 - 0.16 * (i % 2) - 0.05 * (i % 3)),
        o = {
          x,
          L: s,
          d: calm ? 0 : 0.75 + 0.2 * Math.sin(i * 2),
          v: 0,
          goal: calm ? 0 : 0.8,
          t,
          wait: 0,
          r: 0.05 + 0.02 * (i % 3),
        }
      mk('rect', { x: x - W / n / 2, y: H * 0.36, width: W / n, height: H * 0.64, fill: '#0000' }, t)
      o.lf = mk('path', { fill: '#7fa262' }, t)
      o.st = mk(
        'path',
        { fill: 'none', stroke: '#557a45', 'stroke-width': small() ? 6 : 8, 'stroke-linecap': 'round' },
        t
      )
      o.hd = mk('g', {}, t)
      o.hd.innerHTML = PET('#d9546f', '#ec8296')
      o.pp = [...o.hd.querySelectorAll('path')]
      t.addEventListener('click', () => water(o))
      t.addEventListener('pointerenter', (e) => e.pointerType == 'mouse' && o.goal > 0.35 && water(o))
      G.push(o)
    }
    mk(
      'path',
      { d: `M0 ${H * 0.84}Q${W * 0.25} ${H * 0.79} ${W * 0.5} ${H * 0.835}T${W} ${H * 0.82}V${H}H0Z`, fill: '#5f8a4e' },
      g
    )
    mk(
      'path',
      { d: `M0 ${H * 0.9}Q${W * 0.3} ${H * 0.86} ${W * 0.6} ${H * 0.9}T${W} ${H * 0.88}V${H}H0Z`, fill: '#47713f' },
      g
    )
    drawG(0)
  }
  function water(o) {
    if (calm || o.busy) return
    o.busy = 1
    for (let k = 0; k < 3; k++) {
      const q = mk('path', { d: 'M0 -20C9 -5 13 1 13 8A13 13 0 0 1 -13 8C-13 1 -9 -5 0 -20Z', fill: '#5aa9c4' }, g)
      gsap.fromTo(
        q,
        { x: o.x + (k - 1) * 22, y: H * 0.3, scale: 0 },
        { y: H * 0.8, scale: 1, duration: 0.5, delay: k * 0.09, ease: 'power2.in', onComplete: () => q.remove() }
      )
    }
    gsap.delayedCall(0.5, () => {
      o.goal = 0
      o.wait = 3.4
      o.busy = 0
    })
  }
  function drawG(dt) {
    for (const o of G) {
      if (dt) {
        if (o.wait > 0) o.wait -= dt
        else o.goal = Math.min(0.92, o.goal + dt * o.r)
        o.v += ((o.goal - o.d) * (o.goal < 0.1 ? 70 : 12) - o.v * (o.goal < 0.1 ? 5.5 : 6)) * dt
        o.d += o.v * dt
      }
      let x = o.x,
        y = H * 0.86,
        p = `M${x} ${y}`,
        a = 0
      const n = 16
      for (let i = 1; i <= n; i++) {
        const s = i / n
        a = o.d * 2.7 * s * s * s * (o.x < W / 2 ? -1 : 1)
        x += (Math.sin(a) * o.L) / n
        y -= (Math.cos(a) * o.L) / n
        p += `L${x.toFixed(1)} ${y.toFixed(1)}`
      }
      o.st.setAttribute('d', p)
      const k = clamp(o.d),
        z = o.L / 330
      o.hd.setAttribute(
        'transform',
        `translate(${x} ${y}) rotate(${a * 57.3}) scale(${z * (1.12 - 0.3 * k)} ${z * 1.12})`
      )
      const c = gsap.utils.interpolate('#d9546f', '#c9a489', k),
        c2 = gsap.utils.interpolate('#ef8b9d', '#dcc0a4', k)
      o.pp.forEach((e, i) => e.setAttribute('fill', i == 3 ? c2 : c))
      const b = H * 0.86,
        l = o.L,
        f = 1 - k * 0.55
      o.lf.setAttribute('fill', gsap.utils.interpolate('#7fa262', '#b8b483', k))
      o.lf.setAttribute(
        'd',
        `M${o.x} ${b}C${o.x - l * 0.16} ${b - l * 0.2 * f} ${o.x - l * 0.26} ${b - l * 0.35 * f} ${o.x - l * 0.24} ${b - l * 0.58 * f}C${o.x - l * 0.08} ${b - l * 0.44 * f} ${o.x} ${b - l * 0.24} ${o.x} ${b}C${o.x + l * 0.14} ${b - l * 0.18 * f} ${o.x + l * 0.22} ${b - l * 0.26 * f} ${o.x + l * 0.24} ${b - l * 0.46 * f}C${o.x + l * 0.08} ${b - l * 0.36 * f} ${o.x} ${b - l * 0.2} ${o.x} ${b}Z`
      )
    }
  }
  plant()
  let gw = innerWidth,
    gh = innerHeight
  addEventListener('resize', () => {
    // on phones the height changes whenever the address bar hides, so only the width counts there
    if (innerWidth != gw || (!small() && innerHeight != gh)) {
      gw = innerWidth
      gh = innerHeight
      plant()
    }
  })
  if (!calm)
    ScrollTrigger.create({
      trigger: '#suqya',
      start: 'top 35%',
      once: true,
      onEnter: () => G.forEach((o, i) => i != 1 && i != 4 && gsap.delayedCall(i * 0.13, () => water(o))),
    })
  return drawG
}
