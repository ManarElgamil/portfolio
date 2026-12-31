// Numbers that count, a pulse that calms, and fish that follow the pointer.
import { $, $$, calm, gsap, seen, SplitText } from './kit'

export default function numbers() {
  $('#bars').innerHTML = [0, 1, 2, 3]
    .map(
      (i) =>
        `<rect class="br" x="${26 + i * 92}" y="${330 - [40, 95, 170, 265][i]}" width="72" height="400" rx="16" fill="${['#ffe4ad', '#ffc65c', '#fbb03b', '#ef9430'][i]}"/>`
    )
    .join('')
  $('#talk').innerHTML = [
    [470, 90, 1.25, '#fff3ec'],
    [600, 190, 1, '#e98f85'],
    [420, 230, 0.8, '#e98f85'],
    [620, 60, 0.7, '#fff3ec'],
  ]
    .map(
      ([x, y, s, c]) =>
        `<g class="bb"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-66 -44H66Q80 -44 80 -30V22Q80 36 66 36H-24L-54 62V36H-66Q-80 36 -80 22V-30Q-80 -44 -66 -44Z" fill="${c}"/><g fill="#7a1c38"><circle cx="-28" cy="-4" r="7"/><circle cy="-4" r="7"/><circle cx="28" cy="-4" r="7"/></g></g></g>`
    )
    .join('')
  $('#fish').innerHTML = [
    [150, 150, 1, '#f08a5d'],
    [215, 205, 0.55, '#fff6e6'],
    [80, 95, 0.45, '#d9546f'],
  ]
    .map(
      ([x, y, s, c], i) =>
        `<g class="fs"><g transform="translate(${x} ${y}) scale(${s})"><path d="M52 0L100 -34Q88 0 100 34Z" fill="${c}"/><path d="M-78 0C-50 -56 30 -52 62 0C30 52 -50 56 -78 0Z" fill="${c}"/><path d="M-8 -43C8 -20 8 20 -8 43C6 46 16 42 24 38C34 14 34 -14 24 -38C16 -42 6 -46 -8 -43Z" fill="#fff6e6aa"/><circle cx="-48" cy="-9" r="7" fill="#3a1720"/></g></g>`
    )
    .join('')
  const wild = [0, 4, -3, 0, -9, 96, -70, 8, 0, 14, 0, 0, -4, 70, -96, 12, 0, 6, 0, -6, 54, -40, 0, 0],
    pu = { k: calm ? 0 : 1 },
    dp = () =>
      $('#pulse').setAttribute(
        'd',
        'M' + wild.map((v, i) => `${(i * 300) / 23} ${185 - v * pu.k - Math.sin(i * 0.55) * 16 * (1 - pu.k)}`).join('L')
      )
  dp()
  if (!calm) {
    // Everything waits for .bento, because the cards themselves start out of place and would throw the timing off.
    gsap.from('.tile', {
      y: () => gsap.utils.random(140, 320),
      rotation: () => gsap.utils.random(-16, 16),
      rotateX: 50,
      opacity: 0,
      duration: 1.2,
      stagger: 0.1,
      ease: 'back.out(1.3)',
      scrollTrigger: { trigger: '.bento', start: 'top 78%' },
    })
    gsap.from('.br', {
      attr: { y: 520 },
      stagger: 0.12,
      duration: 1.3,
      ease: 'elastic.out(1,.6)',
      scrollTrigger: { trigger: '.bento', start: 'top 55%' },
    })
    gsap.from('.bb', {
      scale: 0,
      transformOrigin: '30% 100%',
      stagger: 0.16,
      duration: 0.9,
      ease: 'elastic.out(1,.5)',
      scrollTrigger: { trigger: '.bento', start: 'top 60%' },
    })
    $$('[data-n]').forEach((e) =>
      gsap.from(e, {
        textContent: 0,
        snap: { textContent: 1 },
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.bento', start: 'top 70%' },
      })
    )
    gsap.to(pu, {
      k: 0,
      duration: 2.6,
      delay: 0.6,
      ease: 'power2.inOut',
      onUpdate: dp,
      scrollTrigger: { trigger: '.bento', start: 'top 35%' },
    })
    const s = new SplitText('#before h2', { type: 'chars' })
    gsap.from(s.chars, {
      rotation: () => gsap.utils.random(-90, 90),
      y: () => gsap.utils.random(-120, 120),
      opacity: 0,
      duration: 1,
      ease: 'back.out(1.8)',
      stagger: 0.04,
      scrollTrigger: { trigger: '#before', start: 'top 65%' },
    })
    const f = $$('.fs').map((e, i) => ({
      x: gsap.quickTo(e, 'x', { duration: 0.9 + i * 0.35 }),
      y: gsap.quickTo(e, 'y', { duration: 0.9 + i * 0.35 }),
    }))
    gsap.ticker.add((t) => {
      if (seen.before && !f.h)
        f.forEach((q, i) => {
          q.x(Math.sin(t * 0.7 + i) * 34)
          q.y(Math.sin(t * 1.1 + i * 2) * 16)
        })
    })
    $$('.tile').forEach((e, i) => {
      if (!matchMedia('(hover:hover)').matches) return
      const rx = gsap.quickTo(e, 'rotationX', { duration: 0.6 }),
        ry = gsap.quickTo(e, 'rotationY', { duration: 0.6 })
      e.addEventListener('pointermove', (v) => {
        const r = e.getBoundingClientRect(),
          x = (v.clientX - r.left) / r.width - 0.5,
          y = (v.clientY - r.top) / r.height - 0.5
        rx(-y * 9)
        ry(x * 9)
        if (i == 3) {
          f.h = 1
          f.forEach((q) => {
            q.x(x * 150)
            q.y(y * 150)
          })
        }
      })
      e.addEventListener('pointerleave', () => {
        rx(0)
        ry(0)
        f.h = 0
      })
    })
  }
}
