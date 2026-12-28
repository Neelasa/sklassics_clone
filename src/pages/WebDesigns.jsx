import { Link } from 'react-router-dom'
import { PlaceholderImage } from '../components/PlaceholderImage'
import { WEBS_DESIGNS } from '../data/projectsData'

export function WebDesigns() {
  return (
    <section className="web-designs-page">
      <title>Website Designs - Sklassics</title>
      <meta name="description" content="Business and industry-specific website designs for SaaS, restaurants, healthcare, and more." />
      <div className="container">
        <div className="page-header">
          <h2>Website Designs</h2>
          <p>Business & industry-specific websites crafted for every need</p>
        </div>

        <div className="designs-grid">
          {WEBS_DESIGNS.map((design) => (
            <article className="design-card" key={design.id}>
              <div className="design-card__media">
                <PlaceholderImage
                  icon={design.icon}
                  label={design.label || design.title}
                  theme={design.theme}
                  image={design.image}
                />
              </div>
              <div className="design-card__body">
                <h3 className="design-card__title">{design.title}</h3>
                <p className="design-card__description">
                  {design.description}
                </p>
                <div className="design-card__tags">
                  <span>{design.badge}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="view-all">
          <Link to="/" className="btn-premium">
            View All Designs
            <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}