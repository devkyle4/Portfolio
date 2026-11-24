import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="py-16">
      <h1 className="font-serif text-4xl font-normal">Page not found</h1>
      <p className="text-sm text-black/60 mt-3">The page you're looking for doesn't exist.</p>
      <Link to="/" className="inline-block mt-6 text-xs uppercase tracking-widest border-b border-black py-1">
        Back home
      </Link>
    </section>
  )
}
