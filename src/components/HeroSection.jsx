import { Icon } from './Icons'
import './HeroSection.css'

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__shape hero__shape--one" aria-hidden="true" />
      <div className="hero__shape hero__shape--two" aria-hidden="true" />
      <div className="hero__shape hero__shape--three" aria-hidden="true" />

      <div className="container hero__content">
        <span className="section-badge hero__badge">
          <Icon name="sparkles" size={14} />
          Welcome to Sklassics
        </span>

        <h1 className="hero__title">
          What Are You <span className="gradient-text">Looking For?</span>
        </h1>

        <p className="hero__subtitle">
          We design stunning websites for every need. Choose your category below to
          explore our sample designs and find your perfect match.
        </p>
      </div>
    </section>
  )
}
