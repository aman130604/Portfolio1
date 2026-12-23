import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail, Phone, Code2 } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { PROFILE, REPOSITORIES } from '../data/portfolioData'

const revealEase = [0.22, 1, 0.36, 1]

function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = PROFILE.socials.email
    }
  }

  const contactChannels = [
    {
      label: 'Email',
      value: PROFILE.email,
      href: PROFILE.socials.email,
      icon: Mail,
      external: false,
    },
    {
      label: 'Phone',
      value: PROFILE.phone,
      href: PROFILE.phoneHref,
      icon: Phone,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/aman-0w12',
      href: PROFILE.socials.linkedin,
      icon: LinkedinIcon,
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/aman130604',
      href: PROFILE.socials.github,
      icon: GithubIcon,
      external: true,
    },
    {
      label: 'HackerRank',
      value: 'hackerrank.com/profile/amanverma130604',
      href: PROFILE.socials.hackerrank,
      icon: Code2,
      external: true,
    },
  ]

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-eyebrow-row">
          <span className="contact-index">07</span>
          <span className="contact-eyebrow">Get In Touch</span>
          <span className="contact-rule" aria-hidden="true" />
        </div>

        <motion.h2
          className="contact-heading"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: revealEase }}
        >
          LET&apos;S BUILD
          <br />
          SOMETHING GREAT.
        </motion.h2>

        <motion.div
          className="contact-cta-bar"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: revealEase }}
        >
          <p className="contact-lead">
            Open to new opportunities, collaborations, and interesting software projects.
            Reach out directly anytime.
          </p>

          <div className="contact-actions">
            <a href={PROFILE.socials.email} className="btn-dark">
              <span>Say Hello</span>
              <ArrowUpRight className="btn-arrow" size={18} strokeWidth={2.2} />
            </a>
            <button
              type="button"
              className="btn-dark-outline"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check size={16} />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy size={16} />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        <div className="contact-grid">
          <div className="contact-channels">
            {contactChannels.map((channel) => {
              const Icon = channel.icon
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="contact-row"
                >
                  <div className="contact-row__left">
                    <Icon size={17} />
                    <span className="contact-row__label">{channel.label}</span>
                  </div>
                  <div className="contact-row__right">
                    <span className="contact-row__value">{channel.value}</span>
                    <ArrowUpRight size={17} className="btn-arrow" />
                  </div>
                </a>
              )
            })}
          </div>

          <div className="contact-repos">
            <span className="contact-repos__title">Featured Projects</span>
            <div className="contact-repos__list">
              {REPOSITORIES.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-repo-card"
                >
                  <div>
                    <h3>{repo.name}</h3>
                    <p>{repo.description}</p>
                  </div>
                  <ArrowUpRight size={18} className="btn-arrow" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
