import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { PROFILE } from '../data/portfolioData'

const revealEase = [0.22, 1, 0.36, 1]

function Hero({ scrollToSection, downloadCV }) {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const firstNameX = useTransform(scrollYProgress, [0, 1], ['0%', '-4%'])
  const lastNameX = useTransform(scrollYProgress, [0, 1], ['0%', '4%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.18])

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-grid-lines" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <motion.div className="hero-inner" style={{ opacity: contentOpacity }}>
        {/* Top Metadata Bar */}
        <motion.div
          className="hero-meta"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: revealEase }}
        >
          <div className="hero-role-pill">
            <span className="hero-role-dot" aria-hidden="true" />
            <span>{PROFILE.role}</span>
          </div>
          <span className="hero-meta__divider" aria-hidden="true">/</span>
          <span className="hero-meta__item">DSA Enthusiast &amp; AI / MERN Builder</span>
          <span className="hero-meta__item hero-meta__item--right">
            B.Tech CSE · {PROFILE.universityLocation}
          </span>
        </motion.div>

        {/* Center Layered Editorial Stage */}
        <div className="hero-stage">
          {/* Upper oversized wordmark */}
          <motion.div
            className="hero-wordmark hero-wordmark--top"
            style={{ x: firstNameX }}
            aria-hidden="true"
          >
            <div className="hero-mask">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.12, ease: revealEase }}
              >
                {PROFILE.firstName}
              </motion.span>
            </div>
          </motion.div>

          {/* Screen-reader accessible heading */}
          <h1 className="sr-only">
            {PROFILE.fullName} — {PROFILE.tagline}
          </h1>

          {/* Center Layered Cutout Portrait */}
          <motion.div
            className="hero-portrait-wrap hero-portrait-wrap--cutout"
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.16, ease: revealEase }}
          >
            <div className="hero-portrait-glow" aria-hidden="true" />
            <img
              src={PROFILE.portraitImage}
              alt={PROFILE.fullName}
              className="hero-portrait-cutout"
              loading="eager"
            />
          </motion.div>

          {/* Lower oversized wordmark overlapping portrait base */}
          <motion.div
            className="hero-wordmark hero-wordmark--bottom"
            style={{ x: lastNameX }}
            aria-hidden="true"
          >
            <div className="hero-mask">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.95, delay: 0.24, ease: revealEase }}
              >
                {PROFILE.lastName}
                <span className="hero-wordmark__dot">.</span>
              </motion.span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Editorial Intro + Actions */}
        <motion.div
          className="hero-bottom"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45, ease: revealEase }}
        >
          <p className="hero-intro">{PROFILE.heroIntro}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn--coral"
              onClick={() => scrollToSection('projects')}
            >
              <span>View Projects</span>
              <ArrowUpRight className="btn-arrow" size={17} strokeWidth={2.2} />
            </button>

            <a href={PROFILE.socials.email} className="btn btn--outline">
              <span>Contact Me</span>
              <Mail size={16} strokeWidth={2} />
            </a>

            <button
              type="button"
              className="btn btn--ghost"
              onClick={downloadCV}
              aria-label="Download Resume"
            >
              <Download size={15} />
              <span>Resume</span>
            </button>
          </div>

          <div className="hero-socials">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hero-social-link"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="hero-social-link"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={PROFILE.socials.email}
              aria-label="Send email"
              className="hero-social-link"
            >
              <Mail size={18} />
            </a>
          </div>
        </motion.div>
      </motion.div>

      <button
        type="button"
        className="hero-scroll-cue"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
      >
        <span>Scroll</span>
        <ArrowDown size={14} />
      </button>
    </section>
  )
}

export default Hero
