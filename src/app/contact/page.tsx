import { email } from '@/data/content'

export const metadata = { title: 'Contact' }

export default function Contact() {
  return (
    <main id="contact">
      <section id="hi">
        <div className="t">
          <p className="say" lang="ar" dir="rtl" style={{ textAlign: 'left' }}>
            ارتَفِعْ لِتَرَى لا لِتُرَى
          </p>
          <p className="src">Rise to see, not to be seen</p>
          <h2>
            Let&apos;s talk about <em>what you need</em>
          </h2>
          <p>Tell me about your business, or the idea you keep coming back to. I read every message myself.</p>
          <a className="mail" href={`mailto:${email}`}>
            {email}
          </a>
          <p className="links">
            <a href="https://www.linkedin.com/in/manar-elgamil-83099222a" target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a href="https://github.com/ManarElgamil" target="_blank" rel="noopener">
              GitHub
            </a>
            <span>Halifax, Canada</span>
          </p>
        </div>
        <div className="m1" data-m="house"></div>
      </section>
    </main>
  )
}
