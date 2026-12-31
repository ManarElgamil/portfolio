// Two cloths and one thread.
import { $, calm, gsap, pin } from './kit'

export default function cloth() {
  const n = 15,
    th = $('#thread')
  let d = ''
  for (let i = 0; i < n; i++) {
    const y = i * 62 + 10
    d += `M8 ${y}L62 ${y + 30}M62 ${y}L8 ${y + 30}`
  }
  th.innerHTML = `<path d="${d}" stroke="#7a1c38" stroke-width="6" stroke-linecap="round" fill="none"/>`
  if (calm) gsap.set('#tag', { left: '62%' })
  else {
    const tl = gsap.timeline()
    tl.fromTo(
      '.half.l',
      { xPercent: -34, rotation: -5 },
      { xPercent: 0, rotation: 0, duration: 1.1, ease: 'power2.inOut' },
      0
    )
      .fromTo(
        '.half.r',
        { xPercent: 34, rotation: 5 },
        { xPercent: 0, rotation: 0, duration: 1.1, ease: 'power2.inOut' },
        0
      )
      .fromTo('#tag', { y: -30, rotation: -7 }, { y: 0, rotation: 3, duration: 1.1 }, 0)
      .fromTo(
        th,
        { clipPath: 'inset(0 -20px 100% -20px)' },
        { clipPath: 'inset(0 -20px 0% -20px)', duration: 1, ease: 'none' },
        1.05
      )
      .to(
        '#tag',
        {
          x: () => innerWidth * 0.92 - $('#tag').offsetWidth - $('#tag').offsetLeft,
          duration: 0.9,
          ease: 'back.inOut(1.5)',
        },
        2
      )
      .to('#tag', { rotation: -3, duration: 0.9 }, 2)
      .fromTo(
        '#cloth .now',
        { scale: 0, rotation: -8 },
        { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)' },
        2.7
      )
      .to({}, { duration: 0.4 })
    pin('#cloth', 1.8, tl)
  }
}
