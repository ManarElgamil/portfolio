// The site used to have a page for each of these. Old links now land on the matching scene.
const scenes = { work: 'arca', story: 'story', about: 'about', contact: 'end' }

export const dynamicParams = false
export const metadata = { robots: { index: false } }
export const generateStaticParams = () => Object.keys(scenes).map((old) => ({ old }))

export default async function Moved({ params }: { params: Promise<{ old: keyof typeof scenes }> }) {
  const to = `/#${scenes[(await params).old]}`
  return (
    <main id="lost">
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <p>
        This moved to <a href={to}>the new page</a>.
      </p>
    </main>
  )
}
