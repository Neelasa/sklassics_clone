import './FeatureCard.css'

export function FeatureCard({ number, title, description }) {
  return (
    <article className="feature-card">
      <div className="feature-card__number" aria-hidden="true">
        {number}
      </div>
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__description">{description}</p>
    </article>
  )
}
