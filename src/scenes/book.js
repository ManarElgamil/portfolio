// A paper pop-up book with three spreads.
import { go } from './hold'
import { $, $$, PET, calm, cloud, gsap, pin, ScrollTrigger } from './kit'

export default function book() {
  const P = (l, b, w, vb, art) =>
    `<div style="left:${l}%;bottom:${b}%;width:${w}%"><svg viewBox="0 0 ${vb}">${art}</svg></div>`
  const sheets = (n, x, s) =>
    Array.from(
      { length: n },
      (_, i) =>
        `<g transform="rotate(${Math.sin(i * s) * 3.2} ${x} ${290 - i * 14})"><rect x="${x - 62 + Math.sin(i * 2.1) * 7}" y="${288 - i * 14}" width="124" height="15" rx="2" fill="${['#fffdf6', '#f9e0d3', '#fff4dd', '#f5cfc6'][i % 4]}" stroke="#c98a72" stroke-width="1.3"/></g>`
    ).join('')
  const hill = (c, d) => `<path d="${d}" fill="${c}"/>`
  const house = (c, r, f) =>
    `<g transform="${f ? 'translate(200 0) scale(-1 1)' : ''}"><path d="M20 230V98L100 34L180 98V230Z" fill="${c}"/><path d="M100 34L180 98V230H128V60Z" fill="#7a1c3818"/><path d="M4 106L100 22L196 106L184 120L100 48L16 120Z" fill="${r}"/><rect x="138" y="30" width="20" height="42" fill="${r}"/><path d="M52 230V176Q52 152 74 152Q96 152 96 176V230Z" fill="${r}"/><circle cx="134" cy="150" r="21" fill="#fff3c9"/><path d="M134 129V171M113 150H155" stroke="${r}" stroke-width="4"/></g>`
  const sp = $$('.sp')
  sp[0].innerHTML =
    P(6, 60, 88, '880 260', cloud(150, 110, 1.2) + cloud(710, 80, 1.5) + cloud(430, 60, 0.9, '#fff6e2')) +
    P(10, 38, 24, '200 310', sheets(19, 100, 1.7)) +
    P(37, 46, 25, '200 310', sheets(12, 100, 1.2)) +
    P(67, 36, 23, '200 310', sheets(16, 100, 2.3)) +
    P(
      38,
      16,
      24,
      '240 200',
      '<rect x="14" y="60" width="212" height="136" rx="16" fill="#d9665c"/><rect x="14" y="150" width="212" height="46" rx="16" fill="#b94a47"/><rect x="52" y="8" width="136" height="70" rx="4" fill="#fffdf6" stroke="#c98a72" stroke-width="1.5"/><path d="M68 28H150M68 44H170M68 60H134" stroke="#d9b7a2" stroke-width="5" stroke-linecap="round"/><g fill="#fff3de">' +
        Array.from(
          { length: 14 },
          (_, i) => `<circle cx="${44 + (i % 7) * 25}" cy="${102 + ((i / 7) | 0) * 26}" r="8.5"/>`
        ).join('') +
        '</g>'
    )
  sp[1].innerHTML =
    P(8, 62, 84, '840 210', hill('#cfe3c4', 'M0 210C120 60 260 70 380 150C520 20 720 50 840 210Z')) +
    P(5, 30, 29, '200 230', house('#ffd9cb', '#c4516a')) +
    P(66, 30, 29, '200 230', house('#cbe3e4', '#3f7f8c', 1)) +
    P(
      31,
      34,
      38,
      '380 150',
      '<path class="wire" d="M0 40C90 150 290 150 380 40" fill="none" stroke="#7a1c38" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/><g class="heart"><path d="M190 146C120 96 150 60 190 90C230 60 260 96 190 146Z" fill="#d9465f"/></g>'
    ) +
    P(
      3,
      8,
      94,
      '940 90',
      '<g fill="#9dbf8c">' +
        Array.from(
          { length: 13 },
          (_, i) =>
            `<path d="M${i * 74} 90q4 -${46 + ((i * 7) % 30)} 34 -${52 + ((i * 11) % 28)}q36 6 40 ${52 + ((i * 11) % 28) + 0}Z"/>`
        ).join('') +
        '</g>'
    )
  sp[2].innerHTML =
    P(
      8,
      64,
      84,
      '840 230',
      cloud(160, 120, 1.5) + cloud(660, 90, 1.7) + '<circle cx="430" cy="110" r="74" fill="#ffc35c"/>'
    ) +
    P(
      27,
      38,
      46,
      '400 420',
      '<path d="M188 420C196 330 178 270 196 200L214 200C206 280 222 340 216 420Z" fill="#96613f"/><path d="M198 262C160 240 130 232 104 236M206 238C240 214 268 206 296 212" stroke="#96613f" stroke-width="10" fill="none" stroke-linecap="round"/><g fill="#8fb572"><circle cx="120" cy="190" r="76"/><circle cx="290" cy="180" r="80"/><circle cx="204" cy="120" r="102"/></g><g fill="#b4d190"><circle cx="110" cy="168" r="46"/><circle cx="276" cy="150" r="48"/><circle cx="188" cy="88" r="62"/></g><g fill="#e8627a"><circle cx="150" cy="150" r="13"/><circle cx="250" cy="104" r="13"/><circle cx="318" cy="196" r="13"/><circle cx="94" cy="212" r="13"/><circle cx="206" cy="180" r="13"/></g>'
    ) +
    [10, 22, 68, 82]
      .map((x, i) =>
        P(
          x,
          18 + (i % 2) * 8,
          10,
          '100 230',
          `<path d="M50 230C46 170 54 150 50 110" stroke="#5d7a48" stroke-width="6" fill="none"/><path d="M50 226C10 200 12 160 20 146C40 170 50 190 50 226Z" fill="#7f9f63"/><g transform="translate(50 116) scale(.82)">${PET(['#d9546f', '#f0a04b', '#d9546f', '#c23b5b'][i], ['#ec8296', '#f8c178', '#ec8296', '#dd6c86'][i])}</g>`
        )
      )
      .join('')
  // Shrinks the book until its tallest drawing, standing up, stays under the words.
  function fit() {
    const stage = $('#help .stage')
    const room = $('#help .cap').getBoundingClientRect().bottom + 14
    const copy = $('#help .book').cloneNode(true)
    copy.style.visibility = 'hidden'
    copy.querySelectorAll('.sp > *').forEach((e) => (e.style.transform = 'rotateX(-90deg)'))
    stage.append(copy)
    let size = 1
    for (let i = 0; i < 6; i++) {
      copy.style.setProperty('--fit', size)
      const top = Math.min(...[...copy.querySelectorAll('.sp svg > *')].map((e) => e.getBoundingClientRect().top))
      if (top >= room) break
      const { bottom } = copy.getBoundingClientRect()
      size = Math.max(0.4, size * ((bottom - room) / (bottom - top)) * 0.99)
    }
    copy.remove()
    stage.style.setProperty('--fit', size)
  }
  fit()
  ScrollTrigger.addEventListener('refresh', fit)
  const caps = $$('#help .cap>div'),
    dots = $$('.dots button')
  let cur = -1,
    helpST
  function spread(i, now) {
    if (i == cur) return
    const old = cur,
      f = i > old
    cur = i
    dots.forEach((d, k) => d.classList.toggle('on', k == i))
    caps.forEach((c, k) =>
      gsap.to(c, {
        autoAlpha: k == i ? 1 : 0,
        duration: now || calm ? 0 : 0.3,
        delay: k == i && !now && !calm ? 0.25 : 0,
        overwrite: true, // or a quick scroll leaves two captions on top of each other
      })
    )
    if (!now && !calm)
      gsap.fromTo(caps[i].children, { y: 34 }, { y: 0, duration: 0.8, delay: 0.25, ease: 'back.out(2)', stagger: 0.08 })
    sp.forEach((s, k) => {
      gsap.killTweensOf(s.children)
      const c = [...s.children]
      if (k != i) gsap.to(c, { rotateX: 0, autoAlpha: 0, duration: now || calm ? 0 : 0.28, ease: 'power2.in' })
      else {
        gsap.set(c, { autoAlpha: 1 })
        calm
          ? gsap.set(c, { rotateX: -90 })
          : gsap.fromTo(
              c,
              { rotateX: 0 },
              { rotateX: -90, duration: 1.5, delay: old < 0 ? 0.1 : 0.42, ease: 'elastic.out(1,.5)', stagger: 0.09 }
            )
      }
    })
    if (old >= 0 && !calm)
      gsap.fromTo(
        '.turn',
        { rotateY: f ? 0 : -180, z: 2 },
        {
          rotateY: f ? -180 : 0,
          duration: 0.75,
          ease: 'power2.inOut',
          onComplete: () => gsap.set('.turn', { rotateY: 0 }),
        }
      )
    if (i == 1) {
      gsap.fromTo(
        '.wire',
        { strokeDashoffset: 100 },
        { strokeDashoffset: 0, duration: calm ? 0 : 0.9, delay: calm ? 0 : 1.3, ease: 'power1.inOut' }
      )
      gsap.fromTo(
        '.heart',
        { scale: 0, transformOrigin: '50% 50%' },
        { scale: 1, duration: calm ? 0 : 1.1, delay: calm ? 0 : 2, ease: 'elastic.out(1,.4)' }
      )
    }
  }
  gsap.set('.sp>*', { autoAlpha: 0 })
  gsap.set(caps, { autoAlpha: 0 })
  if (calm) spread(0, 1)
  else {
    gsap.set(caps[0], { autoAlpha: 1 })
    dots[0].classList.add('on')
    helpST = ScrollTrigger.create({
      trigger: '#help',
      start: 'top top',
      end: () => '+=' + innerHeight * 1.9,
      pin: true,
      anticipatePin: 1,
      rests: [0, 0.5, 0.84],
      onUpdate: (s) => spread(Math.min(2, (s.progress * 3) | 0)),
    })
    ScrollTrigger.create({ trigger: '#help', start: 'top 45%', onEnter: () => cur < 0 && spread(0) })
  }
  dots.forEach((d, i) =>
    d.addEventListener('click', () =>
      calm ? spread(i) : go(helpST.start + ((helpST.end - helpST.start) * (i + 0.5)) / 3)
    )
  )
}
