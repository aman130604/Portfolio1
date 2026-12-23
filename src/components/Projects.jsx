import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { GithubIcon } from './Icons'
import { PROJECTS } from '../data/portfolioData'

const revealEase = [0.22, 1, 0.36, 1]

function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-eyebrow-row">
          <span className="section-index">03</span>
          <span className="section-eyebrow">Selected Work</span>
          <span className="section-rule" aria-hidden="true" />
        </div>

        <div className="section-header-split">
          <motion.h2
            className="section-heading section-heading--large"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: revealEase }}
          >
            Selected <span className="text-coral">Projects</span>
            <sup className="section-count">({String(PROJECTS.length).padStart(2, '0')})</sup>
          </motion.h2>
          <motion.p
            className="section-subcopy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.08, ease: revealEase }}
          >
            Real-world builds spanning full-stack travel platforms, real-time eco-driving
            with an AI coach, and algorithmic booking interfaces.
          </motion.p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) => {
            const primaryUrl = project.liveUrl || project.githubUrl
            return (
              <motion.article
                key={project.id}
                className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, delay: idx * 0.08, ease: revealEase }}
              >
                <a
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-media"
                  data-cursor="view"
                  aria-label={`Open ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.subtitle}`}
                    className="project-image"
                    loading="lazy"
                  />
                  <div className="project-media__overlay" aria-hidden="true" />
                  <div className="project-media__top">
                    <span className="project-badge">{project.category}</span>
                    <span className="project-number">{project.number}</span>
                  </div>
                </a>

                <div className="project-body">
                  <div className="project-meta-line">
                    <span className="project-date">{project.date}</span>
                    <span className="project-subtitle-inline">{project.subtitle}</span>
                  </div>

                  <div className="project-title-row">
                    <h3 className="project-title">{project.title}</h3>
                    <a
                      href={primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-title-arrow"
                      aria-label={`Open ${project.title}`}
                    >
                      <ArrowUpRight size={22} />
                    </a>
                  </div>

                  <p className="project-desc">{project.description}</p>

                  <ul className="project-features" aria-label="Key features">
                    {project.features.map((feature) => (
                      <li key={feature} className="project-feature">
                        <span className="project-feature__dot" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="project-footer">
                    <ul className="project-tags" aria-label="Technologies used">
                      {project.technologies.map((tech) => (
                        <li key={tech} className="project-tag">
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="project-links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-action project-action--primary"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={14} className="btn-arrow" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-action project-action--secondary"
                        >
                          <GithubIcon size={14} />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
