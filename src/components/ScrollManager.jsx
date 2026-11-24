import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scrolls to the #section in the URL after a route change (e.g. /blog -> /#projects),
// or to the top of the page when navigating to a new route without a hash.
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
