import { motion } from 'framer-motion'
import { SKILL_CATEGORIES } from '../data/portfolioData'

const revealEase = [0.22, 1, 0.36, 1]

function Skills() {
  return (
    <section id="skills" className="section section--secondary skills">
      <div className="container">
        <div className="section-eyebrow-row">
          <span className="section-index">02</span>
          <span className="section-eyebrow">Technical Arsenal</span>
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
            Skills &amp; <span className="text-coral">Technologies</span>
          </motion.h2>
          <motion.p
            className="section-subcopy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.08, ease: revealEase }}
          >
            Languages, frameworks, databases, and engineering tools I actively work with
            to ship modern applications.
          </motion.p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.index}
              className="skill-card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: revealEase }}
            >
              <div className="skill-card__top">
                <span className="skill-card__index">{category.index}</span>
                <span className="skill-card__count">
                  {String(category.items.length).padStart(2, '0')}
                </span>
              </div>

              <h3 className="skill-card__title">{category.title}</h3>
              <p className="skill-card__desc">{category.description}</p>

              <ul className="skill-card__tags">
                {category.items.map((item) => (
                  <li key={item} className="skill-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
