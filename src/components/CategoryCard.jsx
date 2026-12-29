import { Link } from 'react-router-dom'
import { Icon } from './Icons'
import { PlaceholderImage } from './PlaceholderImage'
import './CategoryCard.css'

export function CategoryCard({ item }) {
  const { image, ...restItem } = item

  const cardContent = (
    <>
      <div className="category-card__media">
        <PlaceholderImage
          icon={item.icon}
          label={item.placeholderLabel || item.title}
          theme={item.theme}
          image={image}
          className="category-card__img"
        />
        <div className="category-card__overlay" />

        {item.external && (
          <span className="category-card__ext" aria-hidden="true">
            <Icon name="external" size={16} />
          </span>
        )}

        <span className="category-card__badge">{item.badge}</span>

        <span className="category-card__icon-box" aria-hidden="true">
          <Icon name={item.icon} size={26} />
        </span>
      </div>

      <div className="category-card__body">
        <h2 className="category-card__title">{item.title}</h2>
        <p className="category-card__subtitle">{item.subtitle}</p>
        <p className="category-card__description">{item.description}</p>

        <div className="category-card__footer">
          <span className="category-card__action">
            {item.cta}
            <Icon name="arrow-right" size={16} />
          </span>
          <span className="category-card__arrow" aria-hidden="true">
            <Icon name="arrow-right" size={16} />
          </span>
        </div>
      </div>
    </>
  )

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="category-card"
      >
        {cardContent}
      </a>
    )
  }

  return (
    <Link to={item.href} className="category-card">
      {cardContent}
    </Link>
  )
}
