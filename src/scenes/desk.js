// Things to tap and drag. Each one answers in its own way.
import { $, $$, calm, gsap, mix, small, Draggable, SplitText } from './kit'

export default function desk() {
  let z = 2
  const T = (o) => gsap.timeline({ onStart: () => (o.busy = 1), onComplete: () => (o.busy = 0) }),
    q = (o, s) => [...o.querySelectorAll(s)],
    big = (t, o, k, at) => t.to(q(o, 'svg'), { scale: k, duration: 0.5, ease: 'back.out(1.8)' }, at)
  /* every object answers in its own way */
  const play = {
    Tea: (o) =>
      T(o)
        .set(q(o, '.steam'), { opacity: 1 })
        .fromTo(
          q(o, '.steam path'),
          { strokeDasharray: '60 400', strokeDashoffset: 60, opacity: 0.95 },
          { strokeDashoffset: -190, duration: 1.9, ease: 'sine.inOut', stagger: 0.18 },
          0
        )
        .to(q(o, '.steam path'), { opacity: 0, duration: 0.6, stagger: 0.18 }, 1.4)
        .to(q(o, '.mint'), { rotation: '+=360', svgOrigin: '94 98', duration: 2, ease: 'power2.inOut' }, 0)
        .fromTo(
          q(o, '.rip'),
          { attr: { r: 8 }, opacity: 1 },
          { attr: { r: 46 }, opacity: 0, duration: 0.9, repeat: 1 },
          0
        ),
    'My journal': (o) => {
      o.open = !o.open
      o.setAttribute(
        'aria-label',
        o.open ? 'My journal, open: One person can change the world with the help of Allah' : 'My journal'
      )
      big(
        T(o).to(
          q(o, '.cov'),
          {
            scaleX: o.open ? -0.72 : 1,
            svgOrigin: '5 146',
            duration: 0.9,
            ease: o.open ? 'back.out(1.3)' : 'power2.inOut',
          },
          0
        ),
        o,
        o.open ? 1.3 : 1,
        0
      )
    },
    'The waves': (o) => {
      const t = T(o)
        .to(q(o, 'svg'), { keyframes: { rotation: [0, -14, 12, -8, 0] }, duration: 0.8 }, 0)
        .set('#tide', { visibility: 'visible' }, 0.2)
      if (calm)
        return t
          .fromTo('#tide', { opacity: 0 }, { opacity: 1, duration: 0.7, yoyo: true, repeat: 1 }, 0.2)
          .set('#tide', { visibility: 'hidden', opacity: 1 })
      t.fromTo('#tide', { yPercent: 105 }, { yPercent: 0, duration: 1.5, ease: 'sine.out' }, 0.2)
        .to('#tide', { yPercent: 105, duration: 1.6, ease: 'sine.in' }, 1.9)
        .fromTo(
          '#tide path',
          { x: (i) => (i % 2 ? -240 : 0) },
          { x: (i) => (i % 2 ? 0 : -240), duration: 3.3, ease: 'none' },
          0.2
        )
        .to(
          $$('.ob svg').filter((e) => !o.contains(e) && e.parentNode.classList.contains('ob')),
          {
            keyframes: { y: [0, -34, 12, -20, 0], rotation: [0, 9, -8, 5, 0] },
            duration: 2.6,
            ease: 'sine.inOut',
            stagger: 0.09,
          },
          0.7
        )
        .set('#tide', { visibility: 'hidden' })
    },
    'Long trails': (o) => {
      const A = $('#about'),
        W = A.clientWidth,
        H = A.clientHeight,
        r = o.getBoundingClientRect(),
        a = A.getBoundingClientRect(),
        x0 = r.left - a.left + r.width / 2,
        y0 = r.top - a.top + r.height * 0.4,
        x1 = x0 < W / 2 ? W * 0.94 : W * 0.06,
        y1 = H * 0.1,
        n = small() ? 9 : 14,
        L = Math.hypot(x1 - x0, y1 - y0),
        t = T(o).to(
          q(o, 'svg'),
          { keyframes: { y: [0, -26, 0, -26, 0], rotation: [0, -12, 4, -12, 0] }, duration: 1 },
          0
        )
      for (let i = 1; i <= n; i++) {
        const u = i / n,
          s = i % 2 ? 1 : -1,
          w = Math.sin(u * Math.PI * 1.6) * W * 0.08,
          e = document.createElement('div')
        e.className = 'step'
        e.innerHTML =
          '<svg viewBox="0 0 26 44"><ellipse cx="13" cy="13" rx="10" ry="13" fill="#8a5a34"/><ellipse cx="13" cy="36" rx="7.500" ry="8" fill="#8a5a34"/></svg>'
        A.insertBefore(e, A.firstChild)
        gsap.set(e, {
          left: mix(x0, x1, u) + w - ((y1 - y0) / L) * s * 15,
          top: mix(y0, y1, u) + ((x1 - x0) / L) * s * 15,
          rotation: Math.atan2(y1 - y0, x1 - x0) * 57.3 + 90,
        })
        t.fromTo(e, { scale: 0, opacity: 0.75 }, { scale: 1, duration: 0.3, ease: 'back.out(3)' }, 0.2 + i * 0.16).to(
          e,
          { opacity: 0, duration: 0.6, onComplete: () => e.remove() },
          1.9 + i * 0.16
        )
      }
    },
    'Arabic poetry': (o) => {
      big(
        big(T(o), o, 1.35, 0)
          .set(q(o, '.loop'), { opacity: 1, strokeDashoffset: 100 }, 0)
          .fromTo(
            '#ink rect',
            { attr: { x: 217, width: 0 } },
            { attr: { x: 15, width: 202 }, duration: 1.3, ease: 'sine.inOut' },
            0.25
          )
          .to(q(o, '.loop'), { strokeDashoffset: 0, duration: 0.6, ease: 'power1.inOut' }, 1.5)
          .to(q(o, '.loop'), { opacity: 0, duration: 0.4 }, 3),
        o,
        1,
        3
      )
    },
    'Students mentored': (o) => {
      const e = o.querySelector('.num'),
        s = { n: 0 }
      T(o)
        .to(q(o, '.pet'), { rotation: '+=360', svgOrigin: '0 0', duration: 1.7, ease: 'power2.inOut' }, 0)
        .to(
          s,
          {
            n: 400,
            duration: 1.5,
            ease: 'power2.out',
            onUpdate: () => (e.textContent = Math.round(s.n) + (s.n >= 400 ? '+' : '')),
          },
          0
        )
        .fromTo(
          q(o, '.kid'),
          { y: 52, opacity: 1 },
          { y: 0, duration: 0.5, ease: 'back.out(2.4)', stagger: 0.12 },
          0.25
        )
        .to(q(o, '.kid'), { y: 52, duration: 0.35, ease: 'back.in(2)', stagger: 0.05 }, 2.3)
        .set(q(o, '.kid'), { opacity: 0 })
    },
    'Two Dalhousie awards': (o) =>
      T(o)
        .to(
          q(o, '.star'),
          {
            keyframes: { scale: [1, 1.7, 1] },
            rotation: '+=360',
            svgOrigin: '85 76',
            duration: 1.1,
            ease: 'power2.inOut',
          },
          0
        )
        .fromTo(
          q(o, '.sp'),
          { x: 0, y: 0, scale: 0.2, rotation: 0, opacity: 1, transformOrigin: '50% 50%' },
          {
            x: (i) => Math.cos(i * 0.9 - 0.2) * 130,
            y: (i) => Math.sin(i * 0.9 - 0.2) * 130,
            scale: 0.5,
            rotation: 200,
            duration: 0.9,
            ease: 'power3.out',
          },
          0.35
        )
        .to(q(o, '.sp'), { y: '+=70', opacity: 0, duration: 0.6, ease: 'power1.in' }, 1.2),
  }
  const go = (o) => {
    if (!o.busy) {
      o.style.zIndex = ++z
      play[o.querySelector('b').textContent](o)
    }
  }
  $$('.ob').forEach((o) =>
    o.addEventListener('keydown', (e) => {
      if (e.key == 'Enter' || e.key == ' ') {
        e.preventDefault()
        go(o)
      }
    })
  )
  Draggable.create('.ob', {
    onClick() {
      go(this.target)
    },
    bounds: '#about',
    inertia: true,
    edgeResistance: 0.7,
    allowNativeTouchScrolling: false,
    onPress() {
      gsap.to(this.target, { scale: 1.08, rotation: '+=' + gsap.utils.random(-7, 7), duration: 0.25 })
      this.target.style.zIndex = ++z
    },
    onRelease() {
      gsap.to(this.target, { scale: 1, duration: 0.7, ease: 'elastic.out(1,.4)' })
    },
  })
  $$('.ob').forEach((o) => gsap.set(o, { rotation: +o.dataset.r }))
  if (!calm)
    gsap.from('.ob', {
      y: () => -innerHeight * 1.1,
      rotation: () => gsap.utils.random(-120, 120),
      duration: 1.5,
      ease: 'bounce.out',
      stagger: 0.13,
      scrollTrigger: { trigger: '#about', start: 'top 40%' },
    })
  if (!calm) {
    const s = new SplitText('#about h2', { type: 'words' })
    gsap.from(s.words, {
      scale: 0,
      duration: 0.9,
      ease: 'elastic.out(1,.6)',
      stagger: 0.12,
      scrollTrigger: { trigger: '#about', start: 'top 50%' },
    })
  }
}
