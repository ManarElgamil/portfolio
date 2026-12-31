// Every line acts out what it says, and the "n't" falls off.
import { $, $$, calm, gsap, pin, small, SplitText } from './kit'

export default function story() {
  const floor = () => {
    const n = $('#nt')
    let t = 0
    for (let e = n; e && e.id != 'story'; e = e.offsetParent) t += e.offsetTop
    return $('#story').clientHeight - t - n.offsetHeight * 0.78 - n.offsetWidth * 0.93
  }
  if (calm) gsap.set('#nt', { opacity: 0.25 })
  else {
    $('#story').classList.add('play')
    const job = new SplitText('#story .job', { type: 'words' }).words,
      ch = $$('#story .ic>span').flatMap((e) => new SplitText(e, { type: 'chars', aria: 'none' }).chars),
      nerve = { a: 0 },
      q = ch.map((e) => [gsap.quickSetter(e, 'x', 'px'), gsap.quickSetter(e, 'rotation', 'deg')]),
      say = $$('#story .b>span')
    const grow = () =>
      Math.min(
        ((innerWidth - 2 * parseFloat(getComputedStyle($('#story')).paddingLeft)) / $('#story .ic').offsetWidth) * 0.98,
        (innerHeight * 0.5) / ($('#story .ic').offsetHeight * 0.72)
      )
    const tl = gsap.timeline()
    /* the weight of it: a whole project drops out from under the first line and lands on a very small "just me" */
    tl.fromTo(
      job,
      { y: 70, rotation: (i) => (i % 2 ? 14 : -14), opacity: 0 },
      { y: 0, rotation: 0, opacity: 1, stagger: 0.1, duration: 0.4, ease: 'back.out(2.2)' },
      0
    )
      .fromTo('#story .me', { scale: 0 }, { scale: 1, duration: 0.35, ease: 'back.out(2.5)' }, 0.55)
      .fromTo(
        '#story .load',
        { yPercent: -100, clipPath: 'inset(100% -20% -30% -20%)' },
        { yPercent: 0, clipPath: 'inset(0% -20% -30% -20%)', duration: 0.5, ease: 'power3.in' },
        0.95
      )
      .set('#story .load', { clipPath: 'none' }, 1.45)
      .to(
        '#story .load',
        { keyframes: { scaleY: [1, 0.66, 1.1, 1], scaleX: [1, 1.1, 0.97, 1] }, duration: 0.5, ease: 'none' },
        1.45
      )
      .to(
        '#story .me',
        { keyframes: { scaleY: [1, 0.28, 0.62, 0.5], scaleX: [1, 1.5, 1.1, 1.2] }, duration: 0.5, ease: 'none' },
        1.42
      )
      .to(job, { keyframes: { y: [0, -34, 0] }, stagger: 0.03, duration: 0.35 }, 1.45)
      .to('#story .me', { keyframes: { x: [0, -9, 9, -7, 7, 0] }, duration: 0.4, ease: 'none' }, 2)
      .to('#story .a', { yPercent: -70, scale: 0.5, opacity: 0, duration: 0.5, ease: 'power2.in' }, 2.55)
      /* the doubt: the letters arrive one by one and cannot stand still */
      .fromTo('#story .told', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 2.95)
      .fromTo(
        ch,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.09, duration: 0.4, ease: 'back.out(1.8)' },
        3.15
      )
      .fromTo('#nt', { opacity: 0, y: -120 }, { opacity: 1, y: 0, duration: 0.4, ease: 'bounce.out' }, 3.75)
      .to(nerve, { a: 1, duration: 0.5 }, 3.6)
      /* the n't hangs, swings and drops, and everything else jumps when it lands */
      .to('#nt', { keyframes: { rotation: [0, 26, 8, 38, 20, 48] }, duration: 1, ease: 'none' }, 4.4)
      .to(
        '#nt',
        { y: floor, x: () => innerWidth * (small() ? 0.05 : -0.12), rotation: 92, duration: 0.8, ease: 'bounce.out' },
        5.4
      )
      .to(nerve, { a: 0, duration: 0.2 }, 5.6)
      .to(ch, { keyframes: { y: [0, -70, 0] }, stagger: 0.05, duration: 0.5, ease: 'power1.inOut' }, 5.68)
      /* and then: I could */
      .to('#story .told', { opacity: 0, y: -40, duration: 0.25 }, 5.4)
      .to('#story .ic', { scale: grow, duration: 0.8, ease: 'back.out(1.5)' }, 6.15)
      .to('#story', { backgroundColor: '#ffdfa0', duration: 0.8 }, 6.15)
      .fromTo(
        say,
        { y: 44, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.05, duration: 0.35, ease: 'back.out(1.8)' },
        6.75
      )
      .fromTo(
        '.drew path',
        { strokeDashoffset: 100 },
        { strokeDashoffset: 0, duration: 0.6, ease: 'power1.inOut' },
        7.6
      )
      .to({}, { duration: 0.6 })
    pin('#story', 3.6, tl, [2.45, 4.35])
    gsap.ticker.add((t) =>
      q.forEach(([x, r], i) => {
        x(nerve.a * (Math.sin(t * 31 + i * 2.3) * 2.4 + Math.sin(t * 47 + i) * 1.4))
        r(nerve.a * Math.sin(t * 27 + i * 1.7) * 3.2)
      })
    )
  }
}
