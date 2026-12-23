import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MapPin, GraduationCap, Code2, Compass } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const revealEase = [0.22, 1, 0.36, 1]

function About() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  const details = [
    {
      icon: GraduationCap,
      label: 'Education',
      value: 'B.Tech CSE · Lovely Professional University',
    },
    {
      icon: Code2,
      label: 'Focus',
      value: 'Full Stack Development & Data Structures / Algorithms',
    },
    {
      icon: Compass,
      label: 'Interests',
      value: 'Full Stack Web Systems, Real-Time Apps & AI Integrations',
    },
    {
      icon: MapPin,
      label: 'Based In',
      value: PROFILE.location,
    },
  ]

  return (
    <section id="about" className="section about" ref={sectionRef}>
      <div className="container">
        <div className="section-eyebrow-row">
          <span className="section-index">01</span>
          <span className="section-eyebrow">About</span>
          <span className="section-rule" aria-hidden="true" />
        </div>

        <div className="about-grid">
          <motion.div
            className="about-visual"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: revealEase }}
          >
            <div className="about-photo-frame">
              <motion.img
                src={PROFILE.aboutImage}
                alt={`${PROFILE.fullName} portrait`}
                className="about-photo"
                style={{ y: imageY }}
                loading="lazy"
              />
              <div className="about-photo-caption">
                <MapPin size={14} className="accent-icon" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: revealEase }}
          >
            <h2 className="section-heading">
              Engineering clean, fast web products with{' '}
              <span className="text-coral">algorithmic discipline.</span>
            </h2>

            <div className="about-paragraphs">
              <p>
                I&apos;m a passionate Full Stack Developer and Computer Science student at
                Lovely Professional University. With a strong foundation in Data Structures
                and Algorithms, I enjoy building intuitive and high-performance web applications.
              </p>
              <p>
                My journey in tech began with exploring problem-solving through coding
                competitions, and today I focus on turning real-world ideas into dependable
                software using React, Node.js, and MongoDB — alongside a growing focus on
                real-time web systems and AI-powered applications.
              </p>
            </div>

            <div className="about-details">
              {details.map((item) => {
                const Icon = item.icon
                return (
                  <div className="about-detail-row" key={item.label}>
                    <div className="about-detail-label">
                      <Icon size={15} className="accent-icon" />
                      <span>{item.label}</span>
                    </div>
                    <p className="about-detail-value">{item.value}</p>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
