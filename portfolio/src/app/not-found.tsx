import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="container missing-page">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <div>
        <Link className="btn btn-primary" href="/projects">Browse projects</Link>
        <Link className="btn" href="/">Return home</Link>
      </div>
    </section>
  )
}
