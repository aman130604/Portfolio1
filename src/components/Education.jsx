import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { EDUCATION } from '../data/portfolioData'

const revealEase = [0.22, 1, 0.36, 1]

function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-eyebrow-row">
          <span className="section-index">05</span>
          <span className="section-eyebrow">Education</span>
          <span className="section-rule" aria-hidden="true" />
        </div>

        <div className="section-header-split">
          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: revealEase }}
          >
            Academic <span className="text-coral">Journey</span>
          </motion.h2>
          <motion.p
            className="section-subcopy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.08, ease: revealEase }}
          >
            Formal computer science education and STEM foundations that shaped my
            engineering approach.
          </motion.p>
        </div>

        <div className="timeline">
          {EDUCATION.map((item, idx) => (
            <motion.article
              key={item.id}
              className="timeline-item"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: revealEase }}
            >
              <div className="timeline-date-col">
                <span className="timeline-date">{item.duration}</span>
                <span className="timeline-score">{item.score}</span>
              </div>

              <div className="timeline-marker" aria-hidden="true">
                <span className="timeline-dot" />
                {idx < EDUCATION.length - 1 && <span className="timeline-line" />}
              </div>

              <div className="timeline-content">
                <h3 className="timeline-degree">{item.degree}</h3>
                <p className="timeline-institution">{item.institution}</p>
                <p className="timeline-desc">{item.description}</p>
                <span className="timeline-location">
                  <MapPin size={13} className="accent-icon" />
                  {item.location}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
