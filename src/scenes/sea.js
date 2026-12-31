// A ship that keeps its parcels safe until the signal returns.
import { $, $$, calm, cloud, gsap, pin, seen, small } from './kit'

export default function sea() {
  const sea = $('.sea'),
    wave = (y, a, l, ph) => {
      let d = `M-300 ${y}`
      for (let x = -300; x <= 2100; x += l) d += `q${l / 4} ${-a} ${l / 2} 0t${l / 2} 0`
      return d + 'V960H-300Z'
    },
    m = small(),
    SX = m ? 640 : 470,
    LX = m ? 850 : 1130,
    dk = [
      [-74, -46],
      [-30, -46],
      [14, -46],
      [-52, -82],
      [-8, -82],
    ],
    col = ['#ffd27d', '#f6b3a5', '#fff3d6', '#c9e2b8', '#f3c9e0']
  sea.innerHTML = `<circle cx="${m ? 760 : 900}" cy="330" r="70" fill="#ffd894"/><g class="cl">${cloud(300, 250, 1.6, '#fffaf3') + cloud(1010, 190, 1.3, '#fffaf3') + cloud(1500, 280, 1.9, '#fffaf3') + cloud(700, 150, 1, '#fffaf3')}</g>
<path class="wv" d="${wave(560, 34, 300)}" fill="#a9d0d8"/><g class="lh"><g transform="translate(${LX} 610)"><g class="rays" fill="none" stroke="#f2934f" stroke-width="7" stroke-linecap="round">${[50, 86, 122].map((r) => `<path d="M${-r * 0.8} ${-222 - r * 0.6}A${r} ${r} 0 0 0 ${-r * 0.8} ${-222 + r * 0.6}"/>`).join('')}</g><path d="M-120 60C-90 -20 90 -30 130 60Z" fill="#8fae7c"/><path d="M-34 0L-22 -180H22L34 0Z" fill="#fffaf0"/><path d="M22 -180L34 0H8L4 -180Z" fill="#7a1c3818"/><path d="M-31 -46L-28 -92H28L31 -46ZM-25 -136L-22 -180H22L25 -136Z" fill="#d9546f"/><rect x="-18" y="-222" width="36" height="42" fill="#ffe08f"/><path d="M-28 -222L0 -256L28 -222Z" fill="#7a1c38"/><rect x="-30" y="-184" width="60" height="9" fill="#7a1c38"/></g></g>
<path class="wv" d="${wave(622, 38, 340)}" fill="#7fb9c6"/><g class="ship"><g transform="translate(${SX} 690)"><g class="bob"><path d="M96 -40V-176H140V-40Z" fill="#fffaf0"/><path d="M96 -176H140V-150H96Z" fill="#d9546f"/><rect x="76" y="-104" width="86" height="66" rx="4" fill="#fff3de"/><g fill="#7fb9c6"><circle cx="98" cy="-74" r="10"/><circle cx="138" cy="-74" r="10"/></g><path d="M118 -176V-216" stroke="#7a1c38" stroke-width="5"/><circle class="lamp" cx="118" cy="-222" r="9" fill="#d9465f"/>${dk.map(([x, y], i) => `<g class="pk"><g transform="translate(${x} ${y})"><rect x="-19" y="-32" width="38" height="33" rx="5" fill="${col[i]}"/><path d="M0 -32V1M-19 -16H19" stroke="#7a1c3860" stroke-width="3"/></g></g>`).join('')}<path d="M-150 -46H196C190 10 160 50 130 56H-90C-122 46 -144 0 -150 -46Z" fill="#c43f58"/><path d="M-150 -46H196L191 -20H-146Z" fill="#fffaf0"/><path d="M-118 24C-108 42 -98 52 -90 56H130C146 52 162 38 174 16Z" fill="#8c2440"/></g></g></g>
<path class="wv" d="${wave(706, 40, 400)}" fill="#4f98aa"/><path class="wv" d="${wave(782, 44, 460)}" fill="#2f7a8f"/><path class="wv" d="${wave(850, 36, 380)}" fill="#1d6277"/>`
  const c = $$('#arca .cap h2'),
    pk = $$('.pk'),
    wv = $$('.wv')
  gsap.ticker.add((t) => {
    if (!seen.arca || calm) return
    wv.forEach((w, i) =>
      w.setAttribute('transform', `translate(${Math.sin(t * 0.35 + i * 1.4) * 46} ${Math.sin(t * 0.8 + i) * 7})`)
    )
    $('.bob').setAttribute('transform', `rotate(${Math.sin(t * 0.9) * 2.6}) translate(0 ${Math.sin(t * 1.2) * 8})`)
  })
  if (calm) {
    gsap.set(c.slice(0, 2), { autoAlpha: 0 })
    gsap.set(c[2], { autoAlpha: 1 })
  } else {
    gsap.set(c.slice(1), { autoAlpha: 0 })
    gsap.set(pk, { scale: 0, transformOrigin: '50% 100%' })
    const cap = (tl, i, at) =>
        tl
          .to(c[i - 1], { autoAlpha: 0, y: -30, duration: 0.25 }, at)
          .fromTo(
            c[i],
            { autoAlpha: 0, y: 46 },
            { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' },
            at + 0.15
          ),
      tl = gsap.timeline()
    tl.fromTo('.ship', { x: -760 }, { x: 0, duration: 1.5, ease: 'power1.out' }, 0)
      .to('.cl', { x: -420, duration: 4.4, ease: 'none' }, 0)
      .to('.rays path', { opacity: 0, stagger: { each: 0.14, from: 'end' }, duration: 0.2 }, 0.4)
    cap(tl, 1, 1.3)
    tl.to(pk, { scale: 1, stagger: 0.17, duration: 0.4, ease: 'back.out(3)' }, 1.5)
    cap(tl, 2, 2.9)
    tl.to('.lamp', { attr: { fill: '#5fb56f' }, duration: 0.1 }, 2.9).to(
      '.rays path',
      { opacity: 1, stagger: 0.12, duration: 0.2 },
      2.9
    )
    ;[...pk].reverse().forEach((p, i) => {
      const [x, y] = dk[4 - i],
        dx = LX - SX - x,
        dy = -292 - y
      tl.to(
        p,
        {
          motionPath: {
            path: [
              { x: 0, y: 0 },
              { x: dx * 0.45, y: dy - 190 },
              { x: dx, y: dy },
            ],
            curviness: 1.3,
          },
          rotation: 320,
          duration: 0.6,
          ease: 'power1.inOut',
        },
        3.15 + i * 0.16
      ).to(p, { scale: 0, duration: 0.12 }, 3.7 + i * 0.16)
    })
    tl.to({}, { duration: 0.3 })
    pin('#arca', 2.3, tl, [1.25, 2.8])
  }
}
