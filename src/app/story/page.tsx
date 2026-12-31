import Link from 'next/link'
import Verses from '@/components/Verses'
import { success } from '@/data/content'

export const metadata = { title: 'My story' }

export default function Story() {
  return (
    <main id="story">
      <section id="begin">
        <div className="t">
          <h2>
            A new graduate, with <em>a whole project</em>
          </h2>
          <p>I studied Computer Science at Dalhousie, and mentored more than 400 students while I was there.</p>
          <p>Then came my first full-time job. I was given a client&apos;s project to handle by myself.</p>
        </div>
        <div className="m1" data-m="sprout"></div>
      </section>
      <section id="doubt">
        <div data-m="tangle"></div>
        <div className="t">
          <h2>
            I told them I <em>couldn&apos;t do it</em>
          </h2>
          <div>
            <p>Then I asked Allah for help.</p>
          </div>
        </div>
      </section>
      <section id="board" className="flip">
        <div className="t">
          <h2>
            So we <em>drew it</em>
          </h2>
          <p>
            I opened a blank page in draw.io and used it like a whiteboard. I asked the client to tell me what the
            problem was, and we started drawing it together.
          </p>
          <p>
            We looked at how it could be automated, step by step, until it became a real solution. Today their reports
            reach the right people on their own.
          </p>
        </div>
        <div className="m1" data-m="board"></div>
      </section>
      <section id="grace">
        <div className="t moment">
          <p className="lead">I couldn&apos;t have done it without Allah, and He has never left me since.</p>
          <p className="ayah" lang="ar" dir="rtl">
            {success}
          </p>
          <p className="src">My success can only come from Allah</p>
          <p>Quran 11:88</p>
        </div>
      </section>
      <section id="morning">
        <div className="t">
          <h2>
            What grew <em>after that</em>
          </h2>
          <p>Hard days still come. These are some of the words I hold on to when they do.</p>
          <Verses />
        </div>
        <div id="vase" aria-hidden="true">
          <div data-m="stem"></div>
        </div>
      </section>
      <p className="nx">
        <Link href="/about">Next, about me</Link>
      </p>
    </main>
  )
}
