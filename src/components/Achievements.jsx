import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Award, FileCheck2, Eye, X } from 'lucide-react'
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData'

const revealEase = [0.22, 1, 0.36, 1]

function Achievements() {
  const [previewCert, setPreviewCert] = useState(null)

  useEffect(() => {
    if (!previewCert) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewCert(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [previewCert])

  return (
    <section id="achievements" className="section section--secondary achievements">
      <div className="container">
        <div className="section-eyebrow-row">
          <span className="section-index">06</span>
          <span className="section-eyebrow">Recognition &amp; Credentials</span>
          <span className="section-rule" aria-hidden="true" />
        </div>

        <div className="achievements-grid">
          {/* Achievements Column */}
          <div className="achievements-col">
            <div className="subhead-row">
              <Award size={18} className="accent-icon" />
              <h2 className="subhead-title">Achievements</h2>
            </div>

            <div className="achievement-cards">
              {ACHIEVEMENTS.map((item, idx) => (
                <motion.article
                  key={item.id}
                  className="achievement-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: revealEase }}
                >
                  <div className="achievement-card__top">
                    <span className="achievement-tag">{item.tag}</span>
                    <span className="achievement-org">{item.organization}</span>
                  </div>
                  <h3 className="achievement-card__title">{item.title}</h3>
                  <p className="achievement-card__desc">{item.description}</p>
                  <div className="achievement-card__actions">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowUpRight size={15} className="btn-arrow" />
                    </a>
                    {item.previewImage && (
                      <button
                        type="button"
                        className="inline-link inline-link--muted"
                        onClick={() => setPreviewCert(item)}
                      >
                        <Eye size={14} />
                        <span>Preview</span>
                      </button>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="certifications-col">
            <div className="subhead-row">
              <FileCheck2 size={18} className="accent-icon" />
              <h2 className="subhead-title">Certifications</h2>
            </div>

            <div className="cert-list">
              {CERTIFICATIONS.map((cert, idx) => {
                const content = (
                  <>
                    <span className="cert-row__num">{String(cert.id).padStart(2, '0')}</span>
                    <div className="cert-row__body">
                      <h3 className="cert-row__title">{cert.title}</h3>
                      <div className="cert-row__meta">
                        <span>{cert.provider}</span>
                        <span aria-hidden="true">·</span>
                        <span>{cert.date}</span>
                      </div>
                      {cert.description && (
                        <p className="cert-row__desc">{cert.description}</p>
                      )}
                    </div>
                    {cert.link && (
                      <span className="cert-row__arrow" aria-hidden="true">
                        <ArrowUpRight size={18} />
                      </span>
                    )}
                  </>
                )

                return cert.link ? (
                  <motion.a
                    key={cert.id}
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-row"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: idx * 0.06, ease: revealEase }}
                  >
                    {content}
                  </motion.a>
                ) : (
                  <motion.div
                    key={cert.id}
                    className="cert-row cert-row--static"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: idx * 0.06, ease: revealEase }}
                  >
                    {content}
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            className="cert-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${previewCert.title} certificate preview`}
          >
            <motion.div
              className="cert-modal"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.3, ease: revealEase }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cert-modal__head">
                <div>
                  <h3>{previewCert.title}</h3>
                  <p>{previewCert.organization}</p>
                </div>
                <button
                  type="button"
                  className="cert-modal__close"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="cert-modal__media">
                <img src={previewCert.previewImage} alt={previewCert.title} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Achievements
