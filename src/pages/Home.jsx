import Hero from '../components/Hero'
import Projects from '../components/Projects'
import News from '../components/News'
import Publications from '../components/Publications'
import Media from '../components/Media'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <News />
      <Publications />
      <Media />
      <Projects />
      <Contact />
    </>
  )
}
