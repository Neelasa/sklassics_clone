import { Link } from 'react-router-dom'
import { PlaceholderImage } from '../components/PlaceholderImage'
import { WEDDING_PLATFORMS } from '../data/projectsData'

export function Wedding() {
  return (
    <section className="wedding-page">
      <title>Wedding Websites - Sklassics</title>
      <meta name="description" content="Multi-faith wedding platform discovery and planning for Hindu, Muslim, and Christian ceremonies." />
      <div className="container">
        <div className="page-header">
          <h2>Wedding Websites</h2>
          <p>Multi-faith wedding platform discovery and planning</p>
        </div>

        <div className="wedding-grid">
          {WEDDING_PLATFORMS.map((wedding) => (
            <article className="wedding-card" key={wedding.id}>
              <div className="wedding-card__media">
                <PlaceholderImage
                  icon={wedding.icon}
                  label={wedding.label || wedding.title}
                  theme={wedding.theme}
                  image={wedding.image}
                />
              </div>
              <div className="wedding-card__body">
                <h3 className="wedding-card__title">{wedding.title}</h3>
                <p className="wedding-card__description">
                  {wedding.description}
                </p>
                <div className="wedding-card__tags">
                  <span>{wedding.badge}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="view-all">
          <Link to="/" className="btn-premium">
            Explore All Platforms
            <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}