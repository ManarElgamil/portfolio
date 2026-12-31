// Letters that fold, seal and post themselves.
import { $, $$, calm, gsap, mix, small, ScrollTrigger, SplitText } from './kit'

export default function mail() {
  const post = $('#post'),
    env = $('.env'),
    box = $$('.box'),
    door = $$('.door'),
    flag = $$('.flag'),
    cs = ['#e58f7b', '#8fb6a0', '#e9b65c']
  let tw,
    on = 0,
    i = 0
  /* where the envelope waits, and the mailboxes standing on their posts */
  const home = () => ({
    x: small() ? 6 : post.clientWidth * 0.1,
    y: small() ? post.clientHeight * 0.24 : post.clientHeight - env.offsetHeight - 8,
  })
  const lay = () => {
    const H = post.clientHeight,
      w = box[0].offsetWidth,
      g = small() ? (post.clientWidth - 3 * w) / 2 : w * 0.2
    box.forEach((b, k) =>
      gsap.set(b, {
        right: (2 - k) * (w + g),
        height: w * 0.7 + H * (small() ? [0.08, 0.18, 0.12] : [0.2, 0.44, 0.3])[k],
      })
    )
  }
  lay()
  addEventListener('resize', lay)
  gsap.set(door, { svgOrigin: '34 104' })
  gsap.set(flag, { svgOrigin: '104 51', rotation: 90 })
  function send() {
    const k = i++ % 3,
      H = post.clientHeight,
      w = env.offsetWidth,
      h = env.offsetHeight,
      b = box[k],
      { x, y } = home(),
      bx = b.offsetLeft + b.offsetWidth * 0.21 - w / 2,
      by = b.offsetTop + b.offsetWidth * 0.42 - h / 2
    // how far the page can stand out of the envelope before it reaches the words above
    const rise = -Math.max(12, Math.min(72, ((y - 0.18 * h - 16) / (1.12 * h)) * 100))
    gsap.set('.env .seal', { '--c': cs[k] })
    tw = gsap
      .timeline({ onComplete: () => on && send() })
      .set(env, { x, y, scale: 1, rotation: 0, opacity: 1 })
      .set('.env .fl', { rotateX: 180, zIndex: 0 })
      .set('.env .seal', { scale: 0, zIndex: 5 })
      .set('.env .fr', { zIndex: 3 })
      .set('.env .sheet', { yPercent: rise * 1.15, rotation: -9, opacity: 0, zIndex: 2 })
    if (!k)
      tw.to(
        flag,
        { rotation: 90, duration: 0.45, ease: 'bounce.out', stagger: 0.08 },
        0
      ) /* the post was collected, all flags go down */
    tw.to('.env .sheet', { yPercent: rise, rotation: 4, opacity: 1, duration: 0.5, ease: 'power2.out' }, 0)
      .to('.env .sheet', { yPercent: 0, rotation: 0, duration: 0.5, ease: 'power2.in' })
      .to(env, { y: y + 10, duration: 0.09, yoyo: true, repeat: 1 })
      .set('.env .fl', { zIndex: 4 })
      .to('.env .fl', { rotateX: 0, duration: 0.4, ease: 'power2.inOut' }, '<')
      .set('.env .sheet', { opacity: 0 })
      .to('.env .seal', { scale: 1, duration: 0.55, ease: 'elastic.out(1.2,.4)' })
      .to(
        env,
        {
          motionPath: {
            path: [
              { x, y },
              // never higher than the post area, or the letter flies over the words
              { x: mix(x, bx, 0.35), y: Math.max(12, Math.min(y, by) - H * 0.12) },
              { x: mix(x, bx, 0.75), y: Math.max(12, by - H * 0.06) },
              { x: bx, y: by },
            ],
            curviness: 1.3,
          },
          rotation: [-10, 12, -14][k],
          duration: 1.15,
          ease: 'power2.inOut',
        },
        'fly'
      )
      .to(door[k], { scaleY: -0.42, duration: 0.45, ease: 'back.out(2)' }, 'fly+=.2')
      .to(env, { scale: 0.12, duration: 0.7, ease: 'power2.in' }, 'fly+=.45')
      .set(env, { opacity: 0 })
      .to(door[k], { scaleY: 1, duration: 0.3, ease: 'back.out(1.6)' }, 'in')
      .to(
        b,
        {
          keyframes: { scaleY: [1, 0.9, 1.06, 1], scaleX: [1, 1.06, 0.97, 1] },
          duration: 0.5,
          ease: 'none',
          transformOrigin: '50% 100%',
        },
        'in'
      )
      .to(flag[k], { rotation: 0, duration: 0.7, ease: 'elastic.out(1.1,.4)' }, 'in+=.15')
      .to({}, { duration: 0.35 })
  }
  if (calm) {
    gsap.set(env, home())
    gsap.set('.env .sheet', { opacity: 0 })
    gsap.set(flag[1], { rotation: 0 })
  } else
    ScrollTrigger.create({
      trigger: '#pivotal',
      start: 'top 60%',
      end: 'bottom 20%',
      onToggle: (s) => {
        on = s.isActive
        if (on) tw && tw.progress() < 1 ? tw.resume() : send()
        else tw?.pause()
      },
    })
  if (!calm) {
    const s = new SplitText('#pivotal h2', { type: 'words' })
    gsap.from(s.words, {
      xPercent: (i) => (i % 2 ? 160 : -160),
      opacity: 0,
      rotation: (i) => (i % 2 ? 8 : -8),
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.06,
      scrollTrigger: { trigger: '#pivotal', start: 'top 55%' },
    })
  }
}
