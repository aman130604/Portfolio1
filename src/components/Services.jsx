import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../data/portfolioData'

const revealEase = [0.22, 1, 0.36, 1]

function Services() {
  return (
    <section id="services" className="section section--secondary services">
      <div className="container">
        <div className="section-eyebrow-row">
          <span className="section-index">04</span>
          <span className="section-eyebrow">What I Offer</span>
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
            Engineering <span className="text-coral">Capabilities</span>
          </motion.h2>
          <motion.p
            className="section-subcopy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.08, ease: revealEase }}
          >
            End-to-end development services focused on clean architecture, responsive UI,
            and measurable runtime performance.
          </motion.p>
        </div>

        <div className="services-list">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.number}
              className="service-row"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: revealEase }}
            >
              <span className="service-row__index">{service.number}</span>
              <h3 className="service-row__title">{service.title}</h3>
              <p className="service-row__desc">{service.description}</p>
              <span className="service-row__arrow" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
