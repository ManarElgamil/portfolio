// The sun comes back and the garden jumps up.
import { $, PET, calm, gsap } from './kit'

export default function ending() {
  const n = 11
  $('#row').innerHTML = Array.from({ length: n }, (_, i) => {
    const x = 40 + i * 136,
      h = [210, 130, 240, 110, 170, 90, 150, 120, 230, 140, 200][i],
      c = [
        ['#c23b5b', '#dd6c86'],
        ['#f0a04b', '#f8c178'],
        ['#e58aa0', '#f6b7c4'],
      ][i % 3]
    return `<g class="up"><path d="M${x} 420C${x - 8} ${400 - h * 0.4} ${x + 8} ${400 - h * 0.7} ${x} ${400 - h}" stroke="#5d7a48" stroke-width="9" fill="none"/><path d="M${x} 410C${x - 50} ${390 - h * 0.2} ${x - 52} ${390 - h * 0.45} ${x - 44} ${390 - h * 0.6}C${x - 14} ${390 - h * 0.4} ${x} ${390 - h * 0.2} ${x} 410Z" fill="#7f9f63"/><g transform="translate(${x} ${406 - h}) rotate(${(i % 2 ? 1 : -1) * (4 + (i % 3) * 3)}) scale(.86)">${PET(...c)}</g></g>`
  }).join('')
  if (!calm) {
    gsap.from('.up', {
      y: 460,
      duration: 1.4,
      ease: 'elastic.out(1,.55)',
      stagger: { each: 0.06, from: 'center' },
      scrollTrigger: { trigger: '#end', start: 'top 25%', toggleActions: 'play none none reverse' },
    })
    gsap.from('#end .sun', {
      yPercent: 55,
      ease: 'none',
      scrollTrigger: { trigger: '#end', start: 'top bottom', end: 'top top', scrub: 0.6 },
    })
    gsap.from('.post', {
      y: 140,
      rotation: -5,
      opacity: 0,
      duration: 1.1,
      ease: 'back.out(1.4)',
      scrollTrigger: { trigger: '#end', start: 'top 35%' },
    })
  }
}
