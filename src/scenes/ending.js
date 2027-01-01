// The sun comes back and the garden jumps up.
import { $, PET, calm, gsap, small } from './kit'

const TALL = 350 // the tallest flower, out of a drawing that is 400 high

// Flowers as big as the screen suggests, but never so tall that they reach the words above them.
function fit() {
  const H = $('#end').clientHeight
  const room = $('#end').getBoundingClientRect().bottom - $('#direct').getBoundingClientRect().bottom - 12
  const k = Math.max(innerWidth / 1440, ((small() ? 0.26 : 0.32) * H) / 400)
  $('#row').style.height = 400 * Math.max(0.3, Math.min(k, room / TALL)) + 'px'
}

export default function ending() {
  const side = 15 // flowers on each side of the middle one, enough to reach both edges
  $('#row').innerHTML = Array.from({ length: side * 2 + 1 }, (_, at) => {
    const x = (at - side) * 136,
      i = (at - side + 5 + 22) % 11,
      h = [210, 130, 240, 110, 170, 90, 150, 120, 230, 140, 200][i],
      c = [
        ['#c23b5b', '#dd6c86'],
        ['#f0a04b', '#f8c178'],
        ['#e58aa0', '#f6b7c4'],
      ][i % 3]
    return `<g class="up"><path d="M${x} 420C${x - 8} ${400 - h * 0.4} ${x + 8} ${400 - h * 0.7} ${x} ${400 - h}" stroke="#5d7a48" stroke-width="9" fill="none"/><path d="M${x} 410C${x - 50} ${390 - h * 0.2} ${x - 52} ${390 - h * 0.45} ${x - 44} ${390 - h * 0.6}C${x - 14} ${390 - h * 0.4} ${x} ${390 - h * 0.2} ${x} 410Z" fill="#7f9f63"/><g transform="translate(${x} ${406 - h}) rotate(${(i % 2 ? 1 : -1) * (4 + (i % 3) * 3)}) scale(.86)">${PET(...c)}</g></g>`
  }).join('')
  fit()
  addEventListener('resize', fit)
  new ResizeObserver(fit).observe($('.post'))
  if (!calm) {
    gsap.from('.up', {
      y: 460,
      duration: 1.4,
      ease: 'elastic.out(1,.55)',
      stagger: { each: 0.05, from: 'center' },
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
