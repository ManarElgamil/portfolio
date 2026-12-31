import Link from 'next/link'

export const metadata = { title: 'Not found' }

export default function NotFound() {
  return (
    <main id="lost">
      <section>
        <div className="t">
          <h2>
            This page <em>isn&apos;t here</em>
          </h2>
          <p>The link may be old. Everything starts at the sunrise.</p>
          <Link className="go" href="/">
            Back to the sunrise
          </Link>
        </div>
        <div className="m1" data-m="sprout"></div>
      </section>
    </main>
  )
}
