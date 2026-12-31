export const metadata = { title: 'Not found' }

export default function NotFound() {
  return (
    <main id="lost">
      <h1>Not here</h1>
      <p>The link may be old. Everything starts at the sunrise.</p>
      {/* a full page load, so the scenes start fresh */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a className="btn" href="/">
        Back to the sunrise
      </a>
    </main>
  )
}
