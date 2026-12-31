import Link from 'next/link'
import ProjectSection from '@/components/ProjectSection'
import { earlier, projects } from '@/data/content'

export const metadata = { title: 'Work' }

export default function Work() {
  return (
    <main id="work">
      {projects.map((p) => (
        <ProjectSection key={p.id} project={p} />
      ))}
      <section id="more">
        <div className="t">
          <h2>Before that</h2>
          <ul className="list">
            {earlier.map(({ title, text, where }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
                <span>{where}</span>
              </li>
            ))}
          </ul>
          <i data-m="edge"></i>
        </div>
      </section>
      <p className="nx">
        <Link href="/story">Next, my story</Link>
      </p>
    </main>
  )
}
