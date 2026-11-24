import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Home', to: '/#hero' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Publications', to: '/#publications' },
  { label: 'Media', to: '/#media' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/#contact' },
]

export default function Header() {
  const location = useLocation()

  // Clicking a section link whose hash is already in the URL wouldn't trigger a route change, so scroll manually.
  const handleClick = (to) => {
    if (to === `${location.pathname}${location.hash}`) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    }
  }

  const isActive = (to) => to === '/blog' && location.pathname.startsWith('/blog')

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-black/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        <nav className="hidden sm:flex items-center gap-8 text-xs font-medium tracking-widest uppercase">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => handleClick(link.to)}
              className={`py-1 border-b transition-colors hover:border-black ${
                isActive(link.to) ? 'border-black' : 'border-transparent'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link to="/" className="flex items-center gap-3.5 ml-auto">
          <span className="font-serif italic text-lg sm:text-xl tracking-tight">
            Evans Kwasi
          </span>
          <div className="w-8 h-8 rounded-full border border-black flex items-center justify-center shrink-0">
            <span className="font-serif text-xs">EK</span>
          </div>
        </Link>
      </div>

      <nav className="sm:hidden flex items-center gap-6 overflow-x-auto px-6 pb-3 text-xs font-medium tracking-widest uppercase">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            onClick={() => handleClick(link.to)}
            className={`whitespace-nowrap ${isActive(link.to) ? 'underline underline-offset-4' : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
