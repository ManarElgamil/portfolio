import Link from 'next/link'

export default function Home() {
  return (
    <main id="home">
      <section id="top">
        <div className="t">
          <h1>Good morning, I&apos;m Manar</h1>
          <p>
            I&apos;m a software and cloud developer in Halifax. I help businesses fix the everyday problems that slow
            their people down.
          </p>
          <Link className="go" href="/contact">
            Tell me about yours
          </Link>
        </div>
        <div data-m="sun"></div>
        <div className="t why">
          <p>
            Sunrise is my favourite part of the day. Most people are still asleep, and everything gets to begin again.
          </p>
        </div>
      </section>
      <section id="help">
        <div data-m="row"></div>
        <div className="t">
          <h2>Where I can help</h2>
          <div className="cols">
            <div>
              <h3>Too much is done by hand</h3>
              <p>
                Someone on your team copies data, builds the same report or sends the same emails every week. I automate
                it.
              </p>
            </div>
            <div>
              <h3>Your tools don&apos;t talk to each other</h3>
              <p>I connect the systems you already use, so nobody has to type the same thing twice.</p>
            </div>
            <div>
              <h3>You have an idea and no one to build it</h3>
              <p>I can take it from our first conversation to something people use, as I did with my own app.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="some">
        <div data-m="works"></div>
        <div className="t">
          <h2>Some of my work</h2>
          <div className="cols">
            <Link href="/work#arca">
              <h3>Ships that lose their signal</h3>
              <p>Keeping every reading safe until the connection returns.</p>
            </Link>
            <Link href="/work#suqya">
              <h3>People memorizing the Quran</h3>
              <p>Suqya, my own app, plans the revision for you.</p>
            </Link>
            <Link href="/work#allswater">
              <h3>Time off that never reached payroll</h3>
              <p>Two systems that finally talk to each other.</p>
            </Link>
          </div>
          <Link className="go" href="/work">
            See all my work
          </Link>
        </div>
      </section>
      <section id="meet">
        <div className="t">
          <h2>
            I once said I <em>couldn&apos;t</em>
          </h2>
          <p>
            I was a new graduate in my first full-time job, and I was given a client&apos;s whole project to run by
            myself.
          </p>
          <Link className="go" href="/story">
            Read what happened next
          </Link>
        </div>
        <div className="m1" data-m="tulip"></div>
      </section>
      <section id="hello" className="flip">
        <div className="t">
          <h2>
            First, tell me <em>what drives you</em>
          </h2>
          <p>
            We talk, over tea or a call, and draw the problem together. Then I suggest the simplest thing that would fix
            it.
          </p>
          <Link className="go" href="/contact">
            Say hello
          </Link>
        </div>
        <div className="m1" data-m="cup"></div>
      </section>
    </main>
  )
}
