// The note folds into an envelope and flies to the sun while worker/index.mjs emails it.
// If that fails, the letter opens in the visitor's own email app instead.
import { $, $$, calm, gsap } from './kit'

export default function letter() {
  const form = $('#note')
  const fields = $$('#note [required]')
  const oops = $('#oops')
  const sent = $('#sent')
  let busy = false
  const ask = ['Tell me your name first.', 'Tell me what drives you.', 'I need your email to write back.']

  const link = () => {
    const [name, message, email] = fields.map((f) => f.value.trim())
    const body = `Hi Manar, I'm ${name}.\n\n${message}\n\nWrite back to me at ${email}`
    return `mailto:${form.dataset.to}?subject=${encodeURIComponent('Hello from ' + name)}&body=${encodeURIComponent(body)}`
  }
  const open = () => (location.href = link())

  // The letter is only called sent when the server says so.
  async function post() {
    const [name, message, email] = fields.map((f) => f.value)
    const old = /(^|\.)manarelgamil\.dev$/.test(location.hostname)
    try {
      const res = await fetch((old ? 'https://manar.elgamil.dev' : '') + '/api/letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message, email, fold: $('#fold').value }),
        signal: AbortSignal.timeout(8000),
      })
      return res.ok && (await res.json()).sent === true
    } catch {
      return false
    }
  }

  function done(ok) {
    $('#sent h3').textContent = ok ? 'On its way.' : 'Not sent yet.'
    $('#sent p').textContent = ok
      ? "Thank you. I'll write back to you."
      : 'Something went wrong here, but your letter is safe. You can send it from your email app.'
    $('#again').hidden = ok
    $('#again').href = link()
    gsap.set(sent, { visibility: 'visible' })
    sent.focus({ preventScroll: true })
    if (!calm) gsap.from(sent.children, { y: 40, opacity: 0, stagger: 0.12, duration: 0.6, ease: 'back.out(1.8)' })
    if (!ok) open()
    busy = false
  }

  function send() {
    if (busy) return
    const k = fields.findIndex((f) => !f.value.trim() || !f.checkValidity())
    if (k >= 0) {
      fields[k].setAttribute('aria-invalid', 'true')
      oops.textContent = k === 2 && fields[2].value.trim() ? "That email doesn't look right." : ask[k]
      fields[k].focus()
      if (!calm) gsap.fromTo(form, { x: 0 }, { keyframes: { x: [0, -10, 10, -6, 6, 0] }, duration: 0.4 })
      return
    }
    busy = true
    const sending = post()
    if (calm) {
      $('#send').textContent = 'Sending'
      return sending.then((ok) => {
        gsap.set(form, { visibility: 'hidden' })
        $('#send').textContent = 'Send it'
        done(ok)
      })
    }
    gsap
      .timeline({ onComplete: () => sending.then(done) })
      .to(form.children, { opacity: 0, duration: 0.2 })
      .to(form, { scaleY: 0.34, duration: 0.35, ease: 'power2.inOut' })
      .to(form, { scale: 0.42, scaleY: 0.3, duration: 0.3, ease: 'power2.in' })
      .set(form, { visibility: 'hidden' })
      .set('#letter', { visibility: 'visible', opacity: 1 })
      .fromTo('#letter', { scale: 0.7 }, { scale: 1, duration: 0.4, ease: 'back.out(2)' })
      .fromTo(
        '#letter .wax',
        { scale: 0, transformOrigin: '50% 50%' },
        { scale: 1, duration: 0.5, ease: 'elastic.out(1.2,.4)' },
        '-=.2'
      )
      .to('#letter', {
        motionPath: {
          path: [
            { x: 0, y: 0 },
            { x: () => -innerWidth * 0.16, y: -150 },
            { x: () => innerWidth * 0.14, y: -110 },
            { x: 0, y: () => $('#end').clientHeight * 0.4 },
          ],
          curviness: 1.4,
        },
        rotation: -14,
        scale: 0.1,
        duration: 1.5,
        ease: 'power1.inOut',
      })
      .set('#letter', { visibility: 'hidden' })
      .fromTo('#end .sun', { scale: 1 }, { keyframes: { scale: [1, 1.12, 1] }, duration: 0.6 }, '-=.1')
      .to('.up', { keyframes: { y: [0, -46, 0] }, duration: 0.5, stagger: { each: 0.03, from: 'center' } }, '<')
  }

  function reset() {
    form.reset()
    gsap.set([sent, '#letter'], { visibility: 'hidden' })
    gsap.set('#letter', { x: 0, y: 0, scale: 1, rotation: 0 })
    gsap.set(form, { visibility: 'visible', scale: 1, scaleY: 1 })
    gsap.set(form.children, { opacity: 1 })
    if (!calm) gsap.from(form, { y: 60, opacity: 0, duration: 0.6, ease: 'back.out(1.5)' })
    fields[0].focus({ preventScroll: true })
  }

  fields.forEach((f) =>
    f.addEventListener('input', () => {
      f.removeAttribute('aria-invalid')
      oops.textContent = ''
    })
  )
  $('#another').addEventListener('click', reset)
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    send()
  })
}
