// Letters rise with the sun, then the sun opens into the page.
import { $, calm, gsap, pin, small, sun, SplitText } from './kit'

export default function sunrise() {
  if (!calm) {
    const s = new SplitText('#top h1', { type: 'words,chars' })
    gsap.from(s.chars, {
      yPercent: 130,
      rotation: () => gsap.utils.random(-14, 14),
      duration: 1.7,
      ease: 'expo.out',
      stagger: 0.045,
    })
    gsap.from('#top .low', { opacity: 0, y: 24, duration: 1.2, delay: 1.3 })
  }
  if (!calm) {
    gsap.to(sun, { rise: 0.02, duration: 3.2, ease: 'power2.out' })
    const tl = gsap.timeline()
    tl.to(sun, { rise: 0.2, duration: 1, ease: 'none', overwrite: true }, 0)
      .to('#top .hi', { yPercent: -26, duration: 1 }, 0)
      .to('#top .low', { opacity: 0, duration: 0.4 }, 0)
      .set('#open', { clipPath: () => `circle(${innerHeight * (small() ? 0.05 : 0.1)}px at 50% 48%)` }, 0.9)
      .fromTo('#open', { opacity: 0 }, { opacity: 1, duration: 0.18, immediateRender: false }, 0.9)
      .to('#open', { clipPath: 'circle(125% at 50% 48%)', duration: 1, ease: 'power2.in' }, 1)
      .from('#open h2', { scale: 0.3, opacity: 0, duration: 0.7, ease: 'back.out(1.6)' }, 1.55)
      .to({}, { duration: 0.55 })
    pin('#top', 1.6, tl)
  }
}
