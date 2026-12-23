import { MARQUEE_TECH } from '../data/portfolioData'

function TechMarquee() {
  const repeated = [...MARQUEE_TECH, ...MARQUEE_TECH]

  return (
    <section className="marquee-section" aria-label="Technologies used">
      <div className="marquee-track">
        {repeated.map((tech, index) => (
          <div className="marquee-item" key={`${tech}-${index}`} aria-hidden={index >= MARQUEE_TECH.length}>
            <span className="marquee-label">{tech}</span>
            <span className="marquee-dot" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  )
}

export default TechMarquee
