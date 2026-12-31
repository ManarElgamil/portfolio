import Link from 'next/link'

export const metadata = { title: 'About' }

export default function About() {
  return (
    <main id="about">
      <section id="outside">
        <div className="t">
          <h2>
            Outside of <em>work</em>
          </h2>
          <p>
            You&apos;ll find me on a trail, or watching the waves. I keep a journal, I read Arabic poetry, and I&apos;d
            choose one honest conversation over a room full of small talk.
          </p>
        </div>
        <div className="m1" data-m="book"></div>
      </section>
      <section id="one" className="flip">
        <div className="t">
          <h2>
            One person <em>can change the world</em>
          </h2>
          <p>I believe that, with the help of Allah.</p>
          <p>
            Dalhousie gave me its Citizenship Award for helping women and non-binary students feel welcome, and its
            Leadership IMPACT Award a year later.
          </p>
        </div>
        <div className="m1" data-m="drop"></div>
      </section>
      <p className="nx">
        <Link href="/contact">Next, say hello</Link>
      </p>
    </main>
  )
}
