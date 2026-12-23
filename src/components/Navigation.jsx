import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

function Navigation({ activeSection, scrollToSection, downloadCV }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleNavClick = (id) => {
    setMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <>
      <motion.header
        className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="nav-inner">
          <a
            href="#home"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('home')
            }}
            aria-label={`${PROFILE.fullName} — Home`}
          >
            <span className="nav-brand__mark">{PROFILE.monogram}</span>
            <span className="nav-brand__dot" aria-hidden="true" />
            <span className="nav-brand__name">{PROFILE.fullName}</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id ||
                  (item.id === 'education' && activeSection === 'achievements')
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNavClick(item.id)
                      }}
                      className={`nav-link ${isActive ? 'is-active' : ''}`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          className="nav-link__indicator"
                          layoutId="nav-active-indicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>

            <button
              type="button"
              className="nav-resume-btn"
              onClick={downloadCV}
              aria-label="Download Resume PDF"
            >
              <span>Resume</span>
              <Download size={14} strokeWidth={2.2} />
            </button>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-drawer"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="mobile-drawer__inner">
              <div className="mobile-drawer__top">
                <span className="eyebrow">Navigation</span>
                <span className="mobile-drawer__loc">{PROFILE.location}</span>
              </div>

              <ul className="mobile-drawer__links">
                {[{ id: 'home', label: 'Home' }, ...NAV_ITEMS].map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={`#${item.id}`}
                      className={`mobile-drawer__link ${activeSection === item.id ? 'is-active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNavClick(item.id)
                      }}
                    >
                      <span className="mobile-drawer__index">0{idx + 1}</span>
                      <span>{item.label}</span>
                      <ArrowUpRight className="mobile-drawer__arrow" size={26} />
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mobile-drawer__footer">
                <button
                  type="button"
                  className="btn btn--coral mobile-drawer__resume"
                  onClick={() => {
                    setMenuOpen(false)
                    downloadCV()
                  }}
                >
                  Download Resume
                  <Download size={16} />
                </button>
                <div className="mobile-drawer__socials">
                  <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                  <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  <a href={PROFILE.socials.email}>Email</a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navigation
