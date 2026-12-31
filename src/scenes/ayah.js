// Light opens over the ayah. The words stay still.
import { calm, gsap } from './kit'

export default function ayah() {
  if (!calm)
    gsap.fromTo(
      '#ayah .in',
      { '--r': '0%' },
      { '--r': '150%', ease: 'none', scrollTrigger: { trigger: '#ayah', start: 'top 65%', end: 'top 5%', scrub: 0.8 } }
    )
}
