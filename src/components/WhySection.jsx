import { WHY_FEATURES } from '../data/homeData'
import { Icon } from './Icons'
import { FeatureCard } from './FeatureCard'
import './WhySection.css'

export function WhySection() {
  return (
    <section className="why-section">
      <div className="container">
        <div className="section-divider why-section__divider" />

        <div className="why-section__header">
          <span className="section-badge why-section__badge">
            <Icon name="sparkles" size={14} />
            Why Sklassics
          </span>
          <h2 className="why-section__title">Premium Designs, Every Category</h2>
          <p className="why-section__subtitle">
            We craft pixel-perfect, high-performance websites tailored to your
            industry and audience.
          </p>
        </div>

        <div className="why-section__grid">
          {WHY_FEATURES.map((feature) => (
            <FeatureCard key={feature.number} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
