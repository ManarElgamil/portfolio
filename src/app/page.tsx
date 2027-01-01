import Desk from '@/components/Desk'
import Header from '@/components/Header'
import Letter from '@/components/Letter'
import Mailbox from '@/components/Mailbox'
import Motion from '@/components/Motion'
import { email, help, success, verses, work } from '@/data/content'

// One page, twelve scenes. How each one moves is in src/scenes.
// Greets by the visitor's own clock, and tells the sky which light to use (see src/scenes/sky.js). It runs before the page is drawn, so the greeting never changes in front of them.
// Morning is from 5 to noon, afternoon until 5, and evening is the rest.
const greet = `var h=new Date().getHours();d=h<5||h>16?'evening':h<12?'morning':'afternoon';document.documentElement.dataset.sky=d;document.getElementById('greet').textContent='Good '+d+','`

export default function Home() {
  return (
    <>
      <Motion />
      <Header />
      <main>
        {/* 1. Sunrise */}
        <section id="top">
          <div className="hi">
            <h1>
              <span id="greet" suppressHydrationWarning>
                Good morning,
              </span>{' '}
              <br />
              I&apos;m Manar
            </h1>
            <script dangerouslySetInnerHTML={{ __html: greet }} />
          </div>
          <p className="low">
            <span>I build software that gives people their time back.</span>
          </p>
          <div id="open">
            <h2>What&apos;s getting in your way?</h2>
          </div>
        </section>

        {/* 2. Pop-up book */}
        <section id="help">
          <div className="cap">
            {help.map((h) => (
              <div key={h.tab}>
                <h2>{h.title}</h2>
                <p>{h.text}</p>
              </div>
            ))}
          </div>
          <div className="stage" aria-hidden="true">
            <div className="book">
              <div className="under"></div>
              <div className="pg"></div>
              <div className="pg r"></div>
              <div className="pg r turn"></div>
              <div className="gut"></div>
              <div className="sp"></div>
              <div className="sp"></div>
              <div className="sp"></div>
            </div>
          </div>
          <div className="dots">
            {help.map((h) => (
              <button key={h.tab}>{h.tab}</button>
            ))}
          </div>
        </section>

        {/* 3. I couldn't */}
        <section id="story">
          <div className="a">
            <p className="job">My first full-time job.</p>
            <p className="load">A whole project,</p>
            <p className="me">just me.</p>
          </div>
          <p className="told">I told them:</p>
          <h2 className="big" aria-label="I couldn't">
            <span className="ic">
              <span>I</span> <span>could</span>
            </span>
            <span>
              <span id="nt">n&apos;t</span>
            </span>
          </h2>
          <p className="b">
            <span>I</span> <span>asked</span> <span>Allah</span> <span>for</span> <span>help.</span> <span>Then</span>{' '}
            <span>the</span> <span>client</span> <span>and</span> <span>I</span>{' '}
            <span className="drew">
              drew it
              <svg viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true">
                <path
                  pathLength="100"
                  d="M28 62C-8 36 40 8 104 8C172 8 206 32 186 56C166 84 60 90 22 66C2 50 24 22 78 14"
                />
              </svg>
            </span>{' '}
            <span>on</span> <span>a</span> <span>blank</span> <span>page.</span>
          </p>
        </section>
        {/* 4. The ayah */}
        <section id="ayah">
          <div className="in">
            <p className="q" lang="ar" dir="rtl">
              {success}
            </p>
            <p>My success can only come from Allah</p>
            <p className="by">Quran 11:88</p>
          </div>
        </section>

        {/* 5. Paper sea */}
        <section id="arca">
          <svg className="sea" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg>
          <div className="cap">
            <h2>Far from shore, ships lose their signal.</h2>
            <h2>Every reading waits safely on board.</h2>
            <h2>Signal&apos;s back. Newest first.</h2>
          </div>
          <p className="by">
            <b>{work.arca.who}</b> {work.arca.text}
          </p>
        </section>

        {/* 6. Garden */}
        <section id="suqya">
          <svg id="garden" role="img" aria-label="Seven tulips that droop until you water them"></svg>
          <h2>Remembering needs watering</h2>
          <p>Tap a tulip before it fades.</p>
          <div className="foot">
            <p className="by">
              <b>{work.suqya.who}</b> {work.suqya.text}
            </p>
            <a className="btn" href={work.suqya.link.href} target="_blank" rel="noopener">
              {work.suqya.link.label}
            </a>
          </div>
        </section>

        {/* 7. Mailboxes */}
        <section id="pivotal">
          <h2>Reports that send themselves</h2>
          <div id="post" aria-hidden="true">
            <Mailbox side="#e58f7b" front="#f3b3a2" />
            <Mailbox side="#8fb6a0" front="#b5d1c1" />
            <Mailbox side="#e9b65c" front="#f5d18d" />
            <div className="env">
              <div className="bk"></div>
              <div className="sheet">
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
              </div>
              <svg className="fr" viewBox="0 0 310 200" preserveAspectRatio="none">
                <path d="M0 8L155 118L310 8V192Q310 200 302 200H8Q0 200 0 192Z" fill="#f8d9c9" />
                <path d="M4 197L128 98M306 197L182 98" stroke="#e2ad97" strokeWidth="2" fill="none" />
              </svg>
              <svg className="fl" viewBox="0 0 310 126">
                <path d="M4 0H306Q312 0 307 6L168 119Q155 129 142 119L3 6Q-2 0 4 0Z" fill="#efb9a4" />
              </svg>
              <div className="seal">
                <svg viewBox="0 0 24 24" width="62%">
                  <path
                    d="M12 3c2 2 3 4 3.200 6 1.800-.8 3-2.200 4-4 1.200 8.500-1 14.500-7.200 14.500S3.600 13.500 4.800 5c1 1.800 2.200 3.200 4 4C9 7 10 5 12 3Z"
                    fill="#fff8ee"
                  />
                </svg>
              </div>
            </div>
          </div>
          <div className="end">
            <p className="by">
              <b>{work.pivotal.who}</b> {work.pivotal.text}
            </p>
            <a className="btn" href={work.pivotal.link.href} target="_blank" rel="noopener">
              {work.pivotal.link.label}
            </a>
          </div>
        </section>

        {/* 8. Two cloths */}
        <section id="cloth">
          <div className="half l">
            <h2>Time off, here.</h2>
          </div>
          <div className="half r">
            <h2>Timesheets, there.</h2>
          </div>
          <svg id="thread" viewBox="0 0 70 900" preserveAspectRatio="none" aria-hidden="true"></svg>
          <div id="tag">Friday off</div>
          <div className="now">
            <span>Now they&apos;re one.</span>
          </div>
          <p className="by">
            <b>{work.allswater.who}</b> {work.allswater.text}
          </p>
        </section>

        {/* 9. Earlier work */}
        <section id="before">
          <h2>Before that</h2>
          <div className="bento">
            <div className="tile" style={{ '--c': '#ffd27d' } as React.CSSProperties}>
              <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" id="bars"></svg>
              <div>
                <strong>
                  <span data-n="15">15</span>%
                </strong>
              </div>
              <div>
                <h3>more efficient quarter-ends</h3>
                <p>AXIS Capital, 2023</p>
              </div>
            </div>
            <div className="tile" style={{ '--c': '#f6bfb5' } as React.CSSProperties}>
              <svg viewBox="0 0 700 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" id="talk"></svg>
              <strong>
                <span data-n="20">20</span>%
              </strong>
              <div>
                <h3>fewer help desk tickets</h3>
                <p>A chatbot for MOBIA, 2022</p>
              </div>
            </div>
            <div className="tile" style={{ '--c': '#c9e2d4' } as React.CSSProperties}>
              <svg viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">
                <path
                  id="pulse"
                  fill="none"
                  stroke="#3d7a62"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <h3>Calmer hospital bookings</h3>
              <p>First place, Shiftkey hackathon, 2024</p>
            </div>
            <div className="tile" style={{ '--c': '#bfdcec' } as React.CSSProperties}>
              <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" id="fish"></svg>
              <h3>Pictures of rare fish</h3>
              <p>First place, Shiftkey hackathon, 2024</p>
            </div>
          </div>
        </section>

        {/* 10. Curtain and verses */}
        <section id="words">
          <div className="t">
            <div className="leaves" aria-live="polite">
              {verses.map((v, i) => (
                <div key={v.source} className={i ? 'leaf' : 'leaf on'}>
                  <p className="by">{v.when}</p>
                  <p className="q" lang="ar" dir="rtl" style={{ textAlign: 'left' }}>
                    {v.arabic}
                  </p>
                  <p className="e">{v.english}</p>
                  <p className="by">{v.source}</p>
                </div>
              ))}
            </div>
            <button id="turn">Turn the page</button>
          </div>
          <div id="vase" aria-hidden="true"></div>
          <canvas id="curtain" aria-hidden="true"></canvas>
        </section>

        {/* 11. Picnic cloth */}
        <section id="about">
          <div className="hd">
            <h2>Outside of work</h2>
            <p>Tap something. Or move it around.</p>
          </div>
          <Desk />
          <svg id="tide" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M-300 90Q-180 0 -60 90T180 90T420 90T660 90T900 90T1140 90T1380 90T1620 90T1860 90V700H-300Z"
              fill="#a9d0da"
              opacity=".85"
            />
            <path
              d="M-300 150Q-180 70 -60 150T180 150T420 150T660 150T900 150T1140 150T1380 150T1620 150T1860 150V700H-300Z"
              fill="#7fb8c5"
              opacity=".9"
            />
            <path
              d="M-300 215Q-180 140 -60 215T180 215T420 215T660 215T900 215T1140 215T1380 215T1620 215T1860 215V700H-300Z"
              fill="#5aa0ab"
              opacity=".92"
            />
          </svg>
        </section>

        {/* 12. Say hello */}
        <section id="end">
          <div className="sun" aria-hidden="true"></div>
          <p className="say" lang="ar" dir="rtl">
            ارتَفِعْ لِتَرَى لا لِتُرَى
          </p>
          <p>Rise to see, not to be seen</p>
          <Letter />
          <p id="direct">
            I read every message myself. Or write to{' '}
            <a className="mail" href={`mailto:${email}`}>
              {email}
            </a>
          </p>
          <svg id="row" viewBox="0 0 1 400" preserveAspectRatio="xMidYMax meet" aria-hidden="true"></svg>
          <p className="links">
            <a target="_blank" rel="noopener" href="https://www.linkedin.com/in/manar-elgamil-83099222a">
              LinkedIn
            </a>
            <a target="_blank" rel="noopener" href="https://github.com/ManarElgamil">
              GitHub
            </a>
            <span style={{ padding: '10px 0' }}>Halifax, Canada</span>
          </p>
        </section>
      </main>
    </>
  )
}
