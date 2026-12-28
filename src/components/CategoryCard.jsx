import { Link } from 'react-router-dom'
import { Icon } from './Icons'
import { PlaceholderImage } from './PlaceholderImage'
import './CategoryCard.css'

export function CategoryCard({ item }) {
  const { image, ...restItem } = item

  const cardContent = (
    <>
      <div className="category-card__media">
        {image ? (
          <img
            src={image}
            alt={item.placeholderLabel || item.title}
            className="category-card__img"
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
              width: '100%',
              height: '100%',
            }}
            loading="lazy"
            onError={e => {
              e.target.onerror = null
              e.target.src = ''
            }}
          />
        ) : (
          <PlaceholderImage
            icon={item.icon}
            label={item.placeholderLabel}
            theme={item.theme}
          />
        )}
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
