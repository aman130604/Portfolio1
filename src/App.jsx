import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import './App.css'
import CustomCursor from './components/CustomCursor'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import TechMarquee from './components/TechMarquee'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Services from './components/Services'
import Education from './components/Education'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { PROFILE } from './data/portfolioData'

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'services',
  'education',
  'achievements',
  'contact',
]

function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: '-18% 0px -42% 0px',
      }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(sectionId)
    }
  }

  const downloadCV = () => {
    const link = document.createElement('a')
    link.href = PROFILE.resumeUrl
    link.download = PROFILE.resumeFileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio">
        <div className="noise-overlay" aria-hidden="true" />
        <CustomCursor />
        <Navigation
          activeSection={activeSection}
          scrollToSection={scrollToSection}
          downloadCV={downloadCV}
        />
        <main>
          <Hero scrollToSection={scrollToSection} downloadCV={downloadCV} />
          <TechMarquee />
          <About />
          <Skills />
          <Projects />
          <Services />
          <Education />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
