import { useEffect } from 'react'
import Hero from '../components/Hero.jsx'
import Work from '../components/Work.jsx'
import Services from '../components/Services.jsx'
import Process from '../components/Process.jsx'
import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'
import { headFor } from '../seo.js'

export default function Home() {
  useEffect(() => {
    document.title = headFor('/').title
  }, [])

  return (
    <>
      <Hero />
      <div className="iso-grid">
        <About />
        <Work />
        <Services />
        <Process />
        <Contact />
      </div>
    </>
  )
}
